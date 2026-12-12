"""버튼박스 기판을 KiCad 에서 내보내 '기판' 탭 자료를 만든다: exhibits/asm/board/{schematic.svg, board.svg, board.glb, board.json}

  python -X utf8 exhibit-src/asm/board_export.py [pcb-lab 경로]

pcb-lab 은 읽기만 한다: 버튼박스 기판 파일 3개(kicad_sch·kicad_pcb·kicad_pro)만 임시 폴더로 복사해 그 복사본에 kicad-cli 를 돌린다.
다른 기판 자료는 열지도 않는다(BOARD 이름 고정).
부품 상자: 회로도는 kicad_sch 의 심볼 그림·핀 끝점을 심볼 위치·회전으로 옮겨 잼(SVG 좌표 = 회로도 mm),
기판은 kicad_pcb 코트야드(SVG 좌표 = 기판 외곽 왼쪽 위 기준 mm). 네트는 기판 패드의 net.
"""
import json
import math
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE.parents[1] / "exhibits" / "asm" / "board"
PCB = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE.parents[2] / "pcb-lab"
BOARD = "ets2_buttonbox"
SRC = PCB / "out" / BOARD
CLI = Path.home() / "AppData/Local/Programs/KiCad/10.0/bin/kicad-cli.exe"
KIND = {"J": "커넥터", "R": "저항", "C": "콘덴서", "U": "칩·모듈", "JP": "납땜 점퍼", "H": "고정 구멍 (회로도에 없음)"}
ROLE = {"U1": "Raspberry Pi Pico (USB·두뇌)", "U2": "MCP23017 입력 확장 칩 (I2C)"}
# 케이스 3D 의 몸체 → 기판 부품. 근거가 문서에 있는 것만 (pcb-lab specs/ets2_buttonbox.json)
LINKS = {
    "sw_key": ("J6", "키스위치 위치 단자 3개 = IN28·29·30 (inputs 의 KEY_ST·KEY_ACC·KEY_IGN)"),
    "sw_cover": ("J9", "커버 토글 조명 감지 (sense_inputs COVER)"),
    "led": ("J11", "LED 띠 전원 출력 (power_out)"),
}


def blocks(s, head):
    i = 0
    while (i := s.find(head, i)) >= 0:
        d, j = 0, i
        while True:
            d += (s[j] == "(") - (s[j] == ")")
            j += 1
            if d == 0:
                break
        yield s[i:j]
        i = j


def run(*a):
    r = subprocess.run([str(CLI), *a], capture_output=True, text=True, encoding="utf-8", errors="replace")
    assert r.returncode == 0, r.stdout + r.stderr


def slim(svg):   # 좌표 소수 둘째 자리까지 (0.01 mm), 제목의 임시 경로·날짜 지움
    svg = re.sub(r"(\d+\.\d{2})\d+", r"\1", svg)
    return re.sub(r"<title>.*?</title>", "", svg, flags=re.S)


# ── 회로도 심볼 상자 ──
def sch_boxes(src):
    lib = next(blocks(src, "(lib_symbols"))
    shapes = {}
    for sym in blocks(lib, '(symbol "'):
        name = sym.split('"')[1]
        if ":" not in name:          # 하위 심볼(_0_1, _1_1)은 바깥 심볼 안에 들어 있다
            continue
        body = re.sub(r"\(property .*?\n\s*\)\)\)", "", sym, flags=re.S)
        pts = [(float(x), float(y)) for x, y in re.findall(r"\((?:start|end|xy|center) ([-\d.]+) ([-\d.]+)\)", body)]
        for pin in blocks(body, "(pin "):
            x, y, a = map(float, re.search(r"\(at ([-\d.]+) ([-\d.]+) ([-\d.]+)\)", pin).groups())
            ln = float(re.search(r"\(length ([-\d.]+)\)", pin)[1])
            pts += [(x, y), (x + ln * math.cos(math.radians(a)), y + ln * math.sin(math.radians(a)))]
        shapes[name] = pts
    rest = src.replace(lib, "")
    boxes, allpts = {}, []
    for inst in blocks(rest, "(symbol\n"):
        lid = re.search(r'\(lib_id "([^"]+)"\)', inst)[1]
        x0, y0, rot = map(float, re.search(r"\(at ([-\d.]+) ([-\d.]+) ([-\d.]+)\)", inst).groups())
        ref = re.search(r'\(property "Reference" "([^"]+)"', inst)[1]
        t = math.radians(rot)
        mir = re.search(r"\(mirror (\w)\)", inst)
        pts = []
        for u, v in shapes[lid]:
            v = -v                   # 심볼 그림은 y 위, 회로도는 y 아래
            if mir and mir[1] == "x":
                v = -v
            if mir and mir[1] == "y":
                u = -u
            pts.append((x0 + u * math.cos(t) + v * math.sin(t), y0 - u * math.sin(t) + v * math.cos(t)))
        allpts += pts
        if not ref.startswith("#"):
            xs, ys = [p[0] for p in pts], [p[1] for p in pts]
            boxes[ref] = [round(min(xs), 2), round(min(ys), 2), round(max(xs), 2), round(max(ys), 2)]
    allpts += [(float(x), float(y)) for x, y in re.findall(r"\((?:xy|at) ([-\d.]+) ([-\d.]+)", rest)]
    xs, ys = [p[0] for p in allpts], [p[1] for p in allpts]
    m = 8
    return boxes, [round(min(xs) - m, 2), round(min(ys) - m, 2), round(max(xs) - min(xs) + 2 * m, 2), round(max(ys) - min(ys) + 2 * m, 2)]


# ── 기판 부품: 코트야드 상자, 값, 패드 네트 ──
def pcb_parts(src):
    edge = next(b for b in blocks(src, "(gr_rect") if "Edge.Cuts" in b)
    (ex0, ey0), (ex1, ey1) = [tuple(map(float, m)) for m in re.findall(r"\((?:start|end) ([-\d.]+) ([-\d.]+)\)", edge)]
    parts = {}
    for fp in blocks(src, '(footprint "'):
        ref = re.search(r'\(property "Reference" "([^"]+)"', fp)[1]
        at = re.search(r"\n\t\t\(at ([-\d.]+) ([-\d.]+)(?: ([-\d.]+))?\)", fp)
        cx, cy, r = float(at[1]), float(at[2]), math.radians(-float(at[3] or 0))
        pts = []
        for g in blocks(fp, "(fp_circle"):     # 고정 구멍은 코트야드가 원
            if '(layer "F.CrtYd")' in g:
                (u, v), (p, q) = [tuple(map(float, m)) for m in re.findall(r"\((?:center|end) ([-\d.]+) ([-\d.]+)\)", g)]
                rr = math.hypot(p - u, q - v)
                pts += [(cx + u - rr - ex0, cy + v - rr - ey0), (cx + u + rr - ex0, cy + v + rr - ey0)]
        for g in [g for h in ("(fp_line", "(fp_rect", "(fp_poly") for g in blocks(fp, h)]:
            if '(layer "F.CrtYd")' in g:
                for u, v in re.findall(r"\((?:start|end|xy) ([-\d.]+) ([-\d.]+)\)", g):
                    u, v = float(u), float(v)
                    pts.append((cx + u * math.cos(r) - v * math.sin(r) - ex0, cy + u * math.sin(r) + v * math.cos(r) - ey0))
        pins = {}
        for pad in blocks(fp, "(pad "):
            n = re.search(r'\(net "([^"]*)"\)', pad)
            if n and n[1]:
                pins[pad.split('"')[1]] = n[1]
        parts[ref] = dict(value=re.search(r'\(property "Value" "([^"]*)"', fp)[1], pins=pins,
                          pcb=[round(min(p[0] for p in pts), 2), round(min(p[1] for p in pts), 2),
                               round(max(p[0] for p in pts), 2), round(max(p[1] for p in pts), 2)] if pts else None)
    return parts, [0, 0, round(ex1 - ex0, 2), round(ey1 - ey0, 2)]


with tempfile.TemporaryDirectory() as tmp:
    t = Path(tmp)
    for ext in ("kicad_sch", "kicad_pcb", "kicad_pro"):
        shutil.copy2(SRC / f"{BOARD}.{ext}", t)
    run("sch", "export", "svg", "-e", "-n", "-o", str(t / "sch"), str(t / f"{BOARD}.kicad_sch"))
    run("pcb", "export", "svg", "--mode-single", "--page-size-mode", "2", "--exclude-drawing-sheet",
        "-l", "F.Cu,B.Cu,F.Silkscreen,Edge.Cuts", "-o", str(t / "board.svg"), str(t / f"{BOARD}.kicad_pcb"))
    # 구리 배선까지 넣으면 6.5 MB → 3D 는 기판·부품·실크·마스크만, 배선은 board.svg 로 본다
    run("pcb", "export", "glb", "-f", "--subst-models", "--include-silkscreen", "--include-soldermask",
        "-o", str(t / "board.glb"), str(t / f"{BOARD}.kicad_pcb"))
    sch_src = (t / f"{BOARD}.kicad_sch").read_text(encoding="utf-8")
    pcb_src = (t / f"{BOARD}.kicad_pcb").read_text(encoding="utf-8")
    OUT.mkdir(parents=True, exist_ok=True)
    sboxes, sview = sch_boxes(sch_src)
    sch_svg = slim((t / "sch" / f"{BOARD}.svg").read_text(encoding="utf-8"))
    sch_svg = re.sub(r'width="[^"]+" height="[^"]+" viewBox="[^"]+"', f'viewBox="{" ".join(map(str, sview))}"', sch_svg, count=1)
    (OUT / "schematic.svg").write_text(sch_svg, encoding="utf-8")
    pcb_svg = slim((t / "board.svg").read_text(encoding="utf-8"))
    (OUT / "board.svg").write_text(re.sub(r'width="[^"]+" height="[^"]+" (viewBox)', r"\1", pcb_svg, count=1), encoding="utf-8")
    shutil.copy2(t / "board.glb", OUT / "board.glb")

parts, pview = pcb_parts(pcb_src)
for ref, p in parts.items():
    p["sch"] = sboxes.get(ref)
    p["kind"] = KIND[re.match(r"[A-Z]+", ref)[0]]
    p["role"] = ROLE.get(ref, "")
missing = [r for r, p in parts.items() if (not p["sch"] and not r.startswith("H")) or not p["pcb"]]
assert not missing, f"회로도·기판 상자 없는 부품: {missing}"
info = dict(source="pcb-lab out/ets2_buttonbox · KiCad 10 kicad-cli 로 내보냄", sch=dict(viewBox=sview), pcb=dict(viewBox=pview),
            parts=dict(sorted(parts.items(), key=lambda kv: (re.match(r"[A-Z]+", kv[0])[0], int(re.search(r"\d+", kv[0])[0])))),
            links={k: dict(ref=r, why=w) for k, (r, w) in LINKS.items()})
(OUT / "board.json").write_text(json.dumps(info, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
for f in sorted(OUT.iterdir()):
    print(f"{f.name:16} {f.stat().st_size // 1024:6} KB")
print(f"부품 {len(parts)}개:", " ".join(parts))
