"""ETS2 버튼박스 케이스: build123d 로 몸체를 짓고, 조립 순서를 충돌 검사로 확인한 뒤 exhibits/asm/buttonbox.{glb,json} 을 쓴다.

  C:/Programming/tools/cad-venv/Scripts/python.exe -X utf8 exhibit-src/asm/buttonbox.py [pcb-lab 경로]

치수 출처 (값마다 옆에 적음):
  KiCad  pcb-lab out/ets2_buttonbox/ets2_buttonbox.kicad_pcb 를 읽음: 기판 외곽·구멍·커넥터 자리·Pico·확장 칩
  실측   pcb-lab specs/ets2_buttonbox.json mechanical (하이박스 크기·벽·기둥 높이·스위치 뒤 깊이)
  피그마 pcb-lab refs/ets2_buttonbox/lid_layout_figma.png 픽셀 측정(틀 120×200, 1px = 1mm)
  EST    어림값 (사용자 12-12 승인). 실측이 오면 EST 만 고친다
좌표: X = 상자 길이(피그마 왼→오, 0–200), Y = 폭(0 = 앞, 120 = 뒤 = 피그마 위), Z = 위. GLB 는 three.js 의 Y-위로 바꿔 쓴다.
검사: 걸음마다 움직이는 몸체를 들어오는 방향으로 DIST 만큼 떨어진 곳에서 0.5 mm 씩 제자리까지 옮기며, 이미 놓인 몸체와
겹치는 부피를 잰다. TOL 넘게 겹치면 실패. 탭핑 나사 × 기둥 밑구멍만 예외(나사산이 파고드는 부피, 계산값의 1.25배까지).
"""
import json
import math
import re
import struct
import sys
from pathlib import Path

from build123d import Align, Box, Cylinder, Pos

HERE = Path(__file__).resolve().parent
OUT = HERE.parents[1] / "exhibits" / "asm"
PCB = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE.parents[2] / "pcb-lab"
KICAD = PCB / "out" / "ets2_buttonbox" / "ets2_buttonbox.kicad_pcb"
TOL, STEP = 1e-3, 0.5
MIN = (Align.MIN, Align.MIN, Align.MIN)

# ── 실측 (specs/ets2_buttonbox.json mechanical) ──
L, W = 200, 120                     # box_outer_mm 200×120×56
LID_H, BODY_H = 15, 41              # box_parts_mm lid_outer 15, body_outer 41
LID_TOP = LID_H - 12                # lid_inner 12 → 뚜껑 윗판 3
LID_WALL, BODY_WALL = 4.5, 2.7      # top_wall_thick 4.5, bottom_wall_thick 2.7
# 몸통 모서리 볼트 기둥: 하이박스 실측 bolt_boss_mm 는 13.5×22.8 인데, 그대로 두면 왼쪽 아래 16 mm 버튼(피그마 21, 104)의 몸통이
# 다 내려오기 전에 기둥에 걸린다(아래 '문제 보기' 검사가 매번 다시 잼). 새로 짓는 케이스라 뚜껑 기둥(피그마 12×24)과 같은 크기로 맞춘다
HIBOX_BOSS = (13.5, 22.8)
BOSS_BODY = (12, 24)
POST_H = 5.5                        # mounting.post_height_mm
PCB_T = 1.6                         # pcb_thickness_mm
REAR = {"tri": 43.5, "cover": 29.3, "mini": 12.8,      # switch_rear_protrusion_mm (뚜껑 안쪽 면에서)
        "m16": 23.5 - 3.7 - LID_TOP}                    # 16 mm 금속: 전장 23.5, 앞 3.7 → 뒤 16.8
FRONT = {"m16": 3.7}
XH_H = 7.0                          # parts/conn_xh*_side.json electrical.height_mm
SOIC_H = 2.65                       # parts/mcp23017_so28.json
PICO = (21, 51, 1.0)                # Pico 데이터시트 51×21, 기판 1 mm

# ── 피그마 (뚜껑 바깥 틀 기준 mm, y 는 피그마 위에서 아래로) ──
LID_BOSS = (12, 24)                 # 네 모서리 검정 사각형
HOLES = [  # (이름, 한글, 종류, x, y, 지름 또는 (가로, 세로))
    ("sw_key", "시동 키스위치", "key", 58, 20, 24), ("sw_hazard", "비상등 삼각형 버튼", "tri", 94, 20, 24),
    ("sw_cover", "커버 토글", "cover", 23, 21, 12),
    ("b12_up", "↑ 버튼", "b12", 136, 15, 12), ("b12_left", "← 버튼", "b12", 124, 27, 12),
    ("b12_right", "→ 버튼", "b12", 148, 27, 12), ("b12_down", "↓ 버튼", "b12", 136, 39, 12),
    ("b12_esc", "esc 버튼", "b12", 170, 15, 12), ("b12_enter", "enter 버튼", "b12", 170, 39, 12),
    *[(f"b16_{i + 1}", "16 mm 금속 버튼", "m16", x, y, 16) for i, (x, y) in
      enumerate([(131, 63), (157, 63), (183, 63), (21, 79), (52, 79), (83, 79), (21, 104), (52, 104), (83, 104)])],
    *[(f"tog_{i + 1}", "미니 토글", "mini", x, y, 6) for i, (x, y) in enumerate([(107, 88), (123, 88), (107, 104), (123, 104)])],
    ("rock_front", "전방 서스펜션 로커", "rock", 146, 96, (22, 30)), ("rock_rear", "후방 서스펜션 로커", "rock", 175, 96, (22, 30)),
]

# ── EST: 어림값 (사용자 12-12 승인: 화면·보고에 '어림' 표시) ──
FLOOR = 2                           # 바닥 두께 (판매 도면 41−40=1 은 의심)
SCREW = dict(d=2.9, L=8, head_d=5.6, head_k=2.2)        # 3 mm 태핑 나사, 냄비머리 (ST2.9 규격표)
WASHER = dict(od=7, id=3.2, t=0.5)                      # M3 평와셔 규격
POST_D, PILOT_D = 7, 2.5            # 기판 기둥 바깥 지름, 나사 밑구멍
USB_HOLE = (12, 8)                  # 가로 × 세로 (마이크로 USB 플러그 몸통 여유)
USB_RECEPT = (8, 5, 2.6)            # Pico 위 USB 소켓 가로 × 깊이 × 높이, 끝에서 1.3 튀어나옴
BOARD_GAP = 2                       # 기판 USB 변 ↔ 뒤 벽 안쪽
BOARD_X1 = L - BOSS_BODY[0] - 1     # 기판 오른쪽 끝: 몸통 모서리 기둥에서 1 (posts.md: 기판은 오른쪽 끝, 삼각형 피함)
REAR.update(b12=20, rock=25, key=50)                    # 12 mm 버튼·로커·키스위치 뒤 깊이 (키: spec ">38, 전장 62")
FRONT_EST = 3                       # 나머지 스위치 앞 머리 높이, 지름 +4
FRONT["key"] = 62 - REAR["key"] - LID_TOP               # 키: 전장 62 − 뒤 − 윗판
FIT = 0.4                           # 스위치 몸통 = 구멍 − 0.4
BOSS_HOLE = 3.5                     # 몸통 모서리 볼트 구멍 (뚜껑 나사는 안 그림)
LED = dict(x0=80, x1=180, z0=25, w=10, t=3)             # J11 에 다는 WS2812 띠: 뒤 벽 안쪽, 길이 100 (위치·길이 전부 어림)


# ── KiCad 읽기 ──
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


def kicad():
    src = KICAD.read_text(encoding="utf-8")
    edge = next(b for b in blocks(src, "(gr_rect") if "Edge.Cuts" in b)
    (x0, y0), (x1, y1) = [tuple(map(float, m)) for m in re.findall(r"\((?:start|end) ([-\d.]+) ([-\d.]+)\)", edge)]
    fps = {}
    for fp in blocks(src, '(footprint "'):
        at = re.search(r"\n\t\t\(at ([-\d.]+) ([-\d.]+)(?: ([-\d.]+))?\)", fp)
        cx, cy, r = float(at[1]), float(at[2]), math.radians(-float(at[3] or 0))
        pts = []
        for g in [g for h in ("(fp_line", "(fp_rect", "(fp_poly") for g in blocks(fp, h)]:
            if '(layer "F.CrtYd")' in g:
                for u, v in re.findall(r"\((?:start|end|xy) ([-\d.]+) ([-\d.]+)\)", g):
                    u, v = float(u), float(v)
                    pts.append((cx + u * math.cos(r) - v * math.sin(r), cy + u * math.sin(r) + v * math.cos(r)))
        ref = re.search(r'\(property "Reference" "([^"]+)"', fp)[1]
        fps[ref] = dict(at=(cx, cy), fp=fp.split('"')[1],
                        crt=(min(p[0] for p in pts), min(p[1] for p in pts), max(p[0] for p in pts), max(p[1] for p in pts)) if pts else None)
    return (x1 - x0, y1 - y0), fps


(BW, BH), FP = kicad()
BY0 = W - BODY_WALL - BOARD_GAP      # 기판 x=0 변(USB 변)이 뒤 벽 쪽
Z_PCB = FLOOR + POST_H               # 기판 밑면


def bw(bx, by):  # KiCad 기판 좌표(y 아래) → 세계 X, Y. 위에서 볼 때 시계 방향 90° 돌림: 기판 x → 앞쪽, 기판 y → 왼쪽
    return BOARD_X1 - by, BY0 - bx


def box(x0, y0, z0, x1, y1, z1):
    return Pos(min(x0, x1), min(y0, y1), z0) * Box(abs(x1 - x0), abs(y1 - y0), z1 - z0, align=MIN)


def cyl(x, y, z0, d, h):
    return Pos(x, y, z0) * Cylinder(d / 2, h, align=(Align.CENTER, Align.CENTER, Align.MIN))


def crt_box(ref, z0, h, shrink=0.5):   # KiCad 코트야드(부품 + 여유 0.5)에서 여유를 뺀 상자
    a, b, c, d = FP[ref]["crt"]
    (X0, Y0), (X1, Y1) = bw(a + shrink, b + shrink), bw(c - shrink, d - shrink)
    return box(X0, Y0, z0, X1, Y1, z0 + h)


# ── 몸체 ──
HOLE_W = [bw(*FP[h]["at"]) for h in ("H1", "H2", "H3", "H4")]
pico_c = bw(*FP["U1"]["at"])
usb_y = pico_c[1] + PICO[1] / 2      # Pico 1번 핀 쪽 끝 = USB 쪽 (KiCad 1번 패드가 기판 x≈3.5, 뒤 벽 쪽)
z_usb = Z_PCB + PCB_T + PICO[2] + USB_RECEPT[2] / 2

def make_body(boss):
    body = box(0, 0, 0, L, W, BODY_H) - box(BODY_WALL, BODY_WALL, FLOOR, L - BODY_WALL, W - BODY_WALL, BODY_H + 1)
    for cx in (0, L - boss[0]):
        for cy in (0, W - boss[1]):
            body += box(cx, cy, 0, cx + boss[0], cy + boss[1], BODY_H)
            body -= cyl(cx + boss[0] / 2, cy + boss[1] / 2, BODY_H - 20, BOSS_HOLE, 21)
    for x, y in HOLE_W:
        body += cyl(x, y, FLOOR - 0.5, POST_D, POST_H + 0.5)
        body -= cyl(x, y, FLOOR - 1, PILOT_D, POST_H + 1.01)
    return body - box(pico_c[0] - USB_HOLE[0] / 2, W - BODY_WALL - 1, z_usb - USB_HOLE[1] / 2, pico_c[0] + USB_HOLE[0] / 2, W + 1, z_usb + USB_HOLE[1] / 2)


body = make_body(BOSS_BODY)

board = box(*bw(0, 0), Z_PCB, *bw(BW, BH), Z_PCB + PCB_T)
for x, y in HOLE_W:
    board -= cyl(x, y, Z_PCB - 1, 4.3, PCB_T + 2)       # KiCad MountingHole_4.3mm
z_top = Z_PCB + PCB_T
board += box(pico_c[0] - PICO[0] / 2, pico_c[1] - PICO[1] / 2, z_top, pico_c[0] + PICO[0] / 2, pico_c[1] + PICO[1] / 2, z_top + PICO[2])
board += box(pico_c[0] - USB_RECEPT[0] / 2, usb_y + 1.3 - USB_RECEPT[1], z_top + PICO[2],
             pico_c[0] + USB_RECEPT[0] / 2, usb_y + 1.3, z_top + PICO[2] + USB_RECEPT[2])
board += crt_box("U2", z_top, SOIC_H, shrink=0)

BODIES = {"case": ("몸통", "frame", body), "board": ("기판", "part", board)}
for i, (x, y) in enumerate(HOLE_W, 1):
    BODIES[f"washer_{i}"] = ("와셔", "fastener", cyl(x, y, z_top, WASHER["od"], WASHER["t"]) - cyl(x, y, z_top - 1, WASHER["id"], 3))
    zs = z_top + WASHER["t"]
    BODIES[f"screw_{i}"] = ("태핑 나사", "fastener", cyl(x, y, zs - SCREW["L"], SCREW["d"], SCREW["L"]) + cyl(x, y, zs, SCREW["head_d"], SCREW["head_k"]))
CONN = {"J1": "입력", "J2": "입력", "J3": "입력", "J4": "입력", "J5": "입력", "J6": "입력",
        "J7": "조명 전원", "J9": "커버 토글 조명 감지", "J11": "LED 띠 전원"}   # J8·J10·J12 는 실물에서 비움
for ref, what in CONN.items():
    BODIES[ref] = (f"{ref} 커넥터 ({what})", "part", crt_box(ref, z_top, XH_H))
BODIES["led"] = ("LED 띠", "part", box(LED["x0"], W - BODY_WALL - LED["t"], LED["z0"], LED["x1"], W - BODY_WALL, LED["z0"] + LED["w"]))

z_lid, z_ceil = BODY_H, BODY_H + LID_H - LID_TOP
lid = box(0, 0, z_lid, L, W, z_lid + LID_H) - box(LID_WALL, LID_WALL, z_lid - 1, L - LID_WALL, W - LID_WALL, z_ceil)
for cx in (0, L - LID_BOSS[0]):
    for cy in (0, W - LID_BOSS[1]):
        lid += box(cx, cy, z_lid, cx + LID_BOSS[0], cy + LID_BOSS[1], z_ceil)
SW = []
for name, kor, kind, fx, fy, size in HOLES:
    x, y = fx, W - fy
    rear, front, z_out = REAR[kind], FRONT.get(kind, FRONT_EST), z_lid + LID_H
    if isinstance(size, tuple):
        a, b = size
        lid -= box(x - a / 2, y - b / 2, z_ceil - 1, x + a / 2, y + b / 2, z_out + 1)
        sw = box(x - a / 2 + FIT / 2, y - b / 2 + FIT / 2, z_ceil - rear, x + a / 2 - FIT / 2, y + b / 2 - FIT / 2, z_out)
        sw += box(x - a / 2 - 2, y - b / 2 - 2, z_out, x + a / 2 + 2, y + b / 2 + 2, z_out + front)
    else:
        lid -= cyl(x, y, z_ceil - 1, size, LID_TOP + 2)
        sw = cyl(x, y, z_ceil - rear, size - FIT, rear + LID_TOP) + cyl(x, y, z_out, size + 4, front)
    BODIES[name] = (kor, "part", sw)
    SW.append(name)
BODIES["lid"] = ("뚜껑", "glass", lid)
LIFT = 60   # 뚜껑 묶음을 몸통 위 60 mm 에서 따로 조립하고, 그 높이에서 곧장 내려 덮는다 (화면도 같은 길)

# ── 걸음 ──
pick = lambda kind: [n for n, _, k, *_ in HOLES if k == kind]   # noqa: E731
SEQ = [
    dict(kind="start", bodies=["case"], text="몸통을 놓습니다. 바닥의 기둥 4개는 KiCad 기판 파일의 구멍 자리에 맞춰 세웠습니다."),
    dict(kind="move", bodies=["board"], frm="+z", text="기판을 기둥 위에 얹습니다. 기판 끝의 USB 소켓이 뒤 벽의 구멍과 마주 봅니다."),
    dict(kind="move", bodies=[f"washer_{i}" for i in range(1, 5)], frm="+z", text="구멍 4곳에 와셔를 올립니다. 기판 구멍(4.3 mm)이 나사보다 커서 머리가 빠지지 않게 받칩니다."),
    dict(kind="move", bodies=[f"screw_{i}" for i in range(1, 5)], frm="+z", text="3 mm 태핑 나사로 기판을 기둥에 고정합니다. 나사가 기둥의 밑구멍을 파고 들어가며 조여집니다."),
    dict(kind="move", bodies=["J1", "J2", "J3", "J4", "J5", "J6"], frm="+z", text="버튼 선이 꽂힐 입력 커넥터 6개입니다. 커넥터 하나에 버튼 5개와 공통선 1개가 들어갑니다."),
    dict(kind="move", bodies=["J7"], frm="+z", text="J7은 버튼 조명용 5 V 전원입니다."),   # 어느 버튼 램프인지는 spec 에 없음
    dict(kind="move", bodies=["J9"], frm="+z", text="J9는 커버 토글의 조명 선입니다. 토글을 켰는지도 이 선으로 읽습니다."),
    dict(kind="move", bodies=["J11"], frm="+z", text="J11은 LED 띠에 전원을 주는 커넥터입니다."),
    dict(kind="move", bodies=["led"], frm="-y", text="LED 띠를 뒤 벽 안쪽에 붙입니다. 띠의 자리와 길이는 어림값입니다."),
    dict(kind="start", bodies=["lid"], text="뚜껑은 몸통 위에 띄워 두고 버튼부터 끼웁니다. 구멍 자리는 피그마 배치도 그대로입니다."),
    dict(kind="move", bodies=pick("m16"), frm="+z", text="16 mm 금속 버튼 9개를 위에서 끼웁니다."),
    dict(kind="move", bodies=pick("b12"), frm="+z", text="화살표와 esc·enter, 12 mm 버튼 6개를 끼웁니다."),
    dict(kind="move", bodies=["sw_key"], frm="+z", text="시동 키스위치입니다. 뚜껑 아래로 가장 길게 내려가는 부품입니다."),
    dict(kind="move", bodies=["sw_hazard"], frm="+z", text="비상등 삼각형 버튼입니다. 뒤 깊이 43.5 mm는 실물을 잰 값입니다."),
    dict(kind="move", bodies=["sw_cover"], frm="+z", text="커버 달린 토글 스위치를 끼웁니다."),
    dict(kind="move", bodies=pick("mini"), frm="+z", text="미니 토글 4개를 끼웁니다."),
    dict(kind="move", bodies=pick("rock"), frm="+z", text="앞·뒤 서스펜션을 올리고 내리는 로커 스위치 2개를 끼웁니다."),
    dict(kind="group", bodies=["lid", *SW], frm="+z", lift=LIFT, text=""),   # 글은 검사 뒤에 숫자로 채움
]
for s in SEQ:
    assert all(b in BODIES for b in s["bodies"]), s
assert sorted(b for s in SEQ for b in s["bodies"] if s["kind"] != "group") == sorted(BODIES), "몸체가 걸음에 한 번씩 나와야 함"


# ── 검사 ──
def way(frm):
    return [(-1 if frm[0] == "-" else 1) * (frm[1] == c) for c in "xyz"]


def shared(a, b):
    bb_a, bb_b = a.bounding_box(), b.bounding_box()
    if any(tuple(bb_a.max)[k] <= tuple(bb_b.min)[k] or tuple(bb_b.max)[k] <= tuple(bb_a.min)[k] for k in range(3)):
        return 0.0
    c = a & b
    return c.volume if c else 0.0


def allowed(m, o):   # 탭핑 나사가 기둥 밑구멍 벽을 파고드는 부피 (끝 ~ 기둥 윗면 구간의 고리)
    if m.startswith("screw_") and o == "case":
        run = (Z_PCB) - (z_top + WASHER["t"] - SCREW["L"])
        return 1.25 * math.pi / 4 * (SCREW["d"] ** 2 - PILOT_D ** 2) * run
    return TOL


def check():
    placed, sub, rep = [], [], []
    for n, s in enumerate(SEQ, 1):
        if s["kind"] == "start":
            (sub if s["bodies"] == ["lid"] else placed).extend(s["bodies"])
            rep.append(dict(n=n, ok=True))
            continue
        obst = placed if s["kind"] == "group" or s["bodies"][0] not in SW else sub
        dist = s.get("lift", 70 if s["frm"][1] == "z" else 30)
        u, worst = way(s["frm"]), (0.0, None)
        for b in s["bodies"]:
            for k in range(int(dist / STEP), -1, -1):
                d = k * STEP
                moved = Pos(*(c * d for c in u)) * BODIES[b][2]
                for o in obst:
                    v = shared(moved, BODIES[o][2])
                    lim = allowed(b, o)
                    if v > lim:
                        print(f"걸음 {n} 실패: {b} 가 {d} mm 앞에서 {o} 와 {v:.3f} mm³ 겹침")
                        sys.exit(1)
                    if lim > TOL and k == 0:
                        worst = max(worst, (v, f"{b}×{o} {v:.2f} ≤ {lim:.2f} mm³"))
        if s["kind"] != "group" and s["bodies"][0] in SW:
            sub.extend(s["bodies"])
        elif s["kind"] != "group":
            placed.extend(s["bodies"])
        rep.append(dict(n=n, ok=True, press=worst[1]))
        print(f"걸음 {n} 통과 ({len(s['bodies'])}개, {dist} mm{', ' + worst[1] if worst[1] else ''})")
    return rep


def three(v):   # 세계 (x, y, z) → three.js (x, z, −y)
    return [v[0], v[2], -v[1]]


rep = check()
BODIES_KOR = {k: v[0] for k, v in BODIES.items()}
KIND = {n: k for n, _, k, *_ in HOLES}
EST_REAR = {"b12", "rock", "key"}   # 위 EST 절의 REAR.update


def where_on_case(p, boss):
    if abs(p.Z - FLOOR) < 0.01:
        return "바닥"
    if (p.X <= boss[0] or p.X >= L - boss[0]) and (p.Y <= boss[1] or p.Y >= W - boss[1]):
        return "몸통 기둥"
    return "몸통 벽"


# 뚜껑을 덮은 뒤 스위치 ↔ 몸통 쪽 몸체 사이 최단 거리와 그 두 점 (단면 화면이 이 선을 그린다)
body_side = [b for b in BODIES if b != "lid" and b not in SW]
gaps = sorted([(*BODIES[s][2].distance_to_with_closest_points(BODIES[o][2]), s, o) for s in SW for o in body_side], key=lambda r: r[0])
GAPS = []
for g, p1, p2, s, o in gaps[:4]:
    other = where_on_case(p2, BOSS_BODY) if o == "case" else BODIES_KOR[o]
    est = ([f"{BODIES_KOR[s]} 깊이"] if KIND[s] in EST_REAR else []) + (["바닥 두께"] if other == "바닥" else []) + \
          (["LED 띠 자리"] if o == "led" else []) + (["나사·와셔 크기"] if o.startswith(("screw", "washer")) else [])
    GAPS.append(dict(a=s, b=o, d=round(g, 2), label=f"{BODIES_KOR[s]} ↔ {other}", est=est,
                     p=[three(tuple(p1)), three(tuple(p2))]))
print("뚜껑 아래 가장 가까운 틈:", [(x["d"], x["label"], x["est"]) for x in GAPS])
SEQ[-1]["text"] = (f"버튼을 다 끼운 뚜껑을 그대로 내려 덮습니다. 내려오는 동안 스위치 뒷부분이 기판·커넥터·벽에 닿지 않는지 0.5 mm마다 검사했습니다. "
                   f"가장 가까운 곳은 {GAPS[0]['label'].replace(' ↔ ', '와 ')} 사이 {GAPS[0]['d']:.1f} mm입니다.")

# ── 문제 보기: 몸통 기둥을 하이박스 실측(13.5×22.8)으로 바꿔 같은 뚜껑 덮기를 다시 검사 ──
wide = make_body(HIBOX_BOSS)
hit = None
for k in range(int(LIFT / STEP), -1, -1):   # 뚜껑 묶음을 통째로 0.5 mm씩 내리며 처음 겹치는 높이
    d = k * STEP
    hit = next(((d, b, v) for b in ["lid", *SW] if (v := shared(Pos(0, 0, d) * BODIES[b][2], wide)) > TOL), None)
    if hit:
        break
assert hit, "하이박스 기둥으로도 안 걸림: 문제 보기를 지울 것"
d_hit, b_hit, v_hit = hit
clash = (Pos(0, 0, d_hit) * BODIES[b_hit][2]) & wide        # 처음 닿은 높이에서 겹친 부분 (화면의 빨강)
full = (BODIES[b_hit][2] & wide).bounding_box().size        # 끝까지 눌렀을 때 겹치는 부분의 크기
n_hits = sum(shared(BODIES[b][2], wide) > TOL for b in SW)
fx, fy = next((x, y) for n, _, _, x, y, _ in HOLES if n == b_hit)
spot = ("왼쪽" if fx < L / 2 else "오른쪽") + " " + ("위" if fy < W / 2 else "아래")
gap_now = BODIES[b_hit][2].distance_to(body)
print(f"문제 보기: {b_hit} 가 {d_hit} mm 앞에서 {v_hit:.3f} mm³, 끝까지 {full.X:.2f}×{full.Z:.2f} mm, 같이 걸리는 스위치 {n_hits}개, 지금 틈 {gap_now:.2f}")
PROBLEM = dict(case="case_wide", clash="clash", body=b_hit, d=d_hit, text=(
    f"하이박스를 잰 그대로 몸통 모서리 기둥을 {HIBOX_BOSS[0]:g}×{HIBOX_BOSS[1]:g} mm로 두면, 배치도 {spot}의 {BODIES_KOR[b_hit]}이 "
    f"뚜껑을 다 덮기 {d_hit:g} mm 전에 기둥 모서리에 걸립니다(빨간 부분, {v_hit:.3f} mm³). 끝까지 누르면 폭 {full.X:.1f} mm, "
    f"깊이 {full.Z:.1f} mm만큼 기둥을 파고듭니다" + (f"(같이 걸리는 스위치 {n_hits}개)" if n_hits > 1 else "") + ". "
    f"지금 설계는 기둥을 뚜껑 기둥과 같은 {BOSS_BODY[0]}×{BOSS_BODY[1]} mm로 줄여 이 버튼과 기둥 사이를 {gap_now:.1f} mm 띄웠습니다."))


# ── 도면: 평면도(뚜껑을 위에서, 원점 = 뒤 왼쪽 모서리 = 피그마 원점)·정면도(앞에서) → exhibits/asm/drawing.svg ──
# 부품마다 data-part 와, 그 부품을 고르면 켜지는 치수 묶음(.pd)을 둔다. 어림값 치수는 .est (화면에 '어림')
def fmt(v):
    return f"{v:.1f}".rstrip("0").rstrip(".")


def tbox(x0, y0, z0, x1, y1, z1):   # 세계 상자 → three.js 상자 [min xyz, max xyz]
    return [round(v, 2) for v in (min(x0, x1), min(z0, z1), -max(y0, y1), max(x0, x1), max(z0, z1), -min(y0, y1))]


def bbox3(shape):
    b = shape.bounding_box()
    return tbox(b.min.X, b.min.Y, b.min.Z, b.max.X, b.max.Y, b.max.Z)


MX, MY = 34, 30                         # 평면도 왼쪽 위 여백
H_ALL = BODY_H + LID_H
FY0 = MY + W + 46                       # 정면도 윗변(뚜껑 윗면)
SVG_W, SVG_H = MX + L + 40, FY0 + H_ALL + 34
px = lambda x: MX + x                   # noqa: E731
py = lambda fy: MY + fy                 # noqa: E731  피그마 y(뒤 0 → 앞 120)
pz = lambda z: FY0 + H_ALL - z          # noqa: E731  정면도 높이


def arrow(x, y, dx, dy):
    s, w = 2.2, 0.8
    return f'<path class="ar" d="M{x:.2f},{y:.2f} l{(-dx * s - dy * w):.2f},{(-dy * s + dx * w):.2f} l{(2 * dy * w):.2f},{(-2 * dx * w):.2f}z"/>'


def dim(a, b, at, text, vertical=False, est=False, ext_from=None):
    """a→b 구간(가로면 x, 세로면 y), at = 치수선 자리. ext_from = 연장선 시작 좌표(없으면 안 그림)"""
    cls = "d est" if est else "d"
    text = text + (" 어림" if est else "")
    if vertical:
        o = [f'<line x1="{at:.2f}" y1="{a:.2f}" x2="{at:.2f}" y2="{b:.2f}"/>', arrow(at, a, 0, -1), arrow(at, b, 0, 1)]
        if ext_from is not None:
            o += [f'<line class="x" x1="{ext_from:.2f}" y1="{v:.2f}" x2="{at + (1.5 if at > ext_from else -1.5):.2f}" y2="{v:.2f}"/>' for v in (a, b)]
        o.append(f'<text x="{at - 1.4:.2f}" y="{(a + b) / 2:.2f}" transform="rotate(-90 {at - 1.4:.2f} {(a + b) / 2:.2f})">{text}</text>')
    else:
        o = [f'<line x1="{a:.2f}" y1="{at:.2f}" x2="{b:.2f}" y2="{at:.2f}"/>', arrow(a, at, -1, 0), arrow(b, at, 1, 0)]
        if ext_from is not None:
            o += [f'<line class="x" x1="{v:.2f}" y1="{ext_from:.2f}" x2="{v:.2f}" y2="{at + (1.5 if at > ext_from else -1.5):.2f}"/>' for v in (a, b)]
        o.append(f'<text x="{(a + b) / 2:.2f}" y="{at - 1.4:.2f}">{text}</text>')
    return f'<g class="{cls}">{"".join(o)}</g>'


DRAW = {}   # 부품 id → 표·3D 강조에 쓰는 값
svg_parts, svg_pd = [], []


def part(pid, label, size, x, y, shapes, dims, box, est=()):
    DRAW[pid] = dict(label=label, size=size, x=round(x, 1), y=round(y, 1), est=list(est), box=box)
    g = f'<g class="p" data-part="{pid}">{shapes}</g>'
    svg_parts.append(g) if pid in BODIES else svg_parts.insert(0, g)   # 구멍(스위치)이 맨 위: 기판 점선 상자가 누름을 가로채지 않게
    svg_pd.append(f'<g class="pd" data-for="{pid}">{"".join(dims)}</g>')


z_out = z_lid + LID_H
for i, (name, kor, kind, fx, fy, size) in enumerate(HOLES, 1):
    rear, front = REAR[kind], FRONT.get(kind, FRONT_EST)
    est = ([f"뒤 깊이 {fmt(rear)}"] if kind in EST_REAR else []) + ([f"앞 머리 {fmt(front)}"] if kind not in FRONT else [])
    if isinstance(size, tuple):
        a, b = size
        shp = f'<rect class="o" x="{px(fx - a / 2):.2f}" y="{py(fy - b / 2):.2f}" width="{a}" height="{b}"/>'
        hw, stext = a / 2, f"{a}×{b}"
    else:
        shp = f'<circle class="o" cx="{px(fx):.2f}" cy="{py(fy):.2f}" r="{size / 2}"/>'
        hw, stext = size / 2, f"⌀{size}"
    shp += f'<text class="tag" x="{px(fx):.2f}" y="{py(fy) + 1.6:.2f}">{i}</text>'
    dims = [dim(px(0), px(fx), py(fy), fmt(fx)), dim(py(0), py(fy), px(fx), fmt(fy), vertical=True),
            f'<text class="d lab" x="{px(fx + hw) + 1.5:.2f}" y="{py(fy) - hw - 1:.2f}">{stext}</text>',
            # 정면도: 스위치 옆모습(점선)과 뚜껑 안쪽 면에서 뒤 깊이
            f'<rect class="h sw" x="{px(fx - hw + FIT / 2):.2f}" y="{pz(z_ceil):.2f}" width="{2 * hw - FIT:.2f}" height="{rear:.2f}"/>',
            dim(pz(z_ceil), pz(z_ceil - rear), px(fx + hw) + 4, f"뒤 {fmt(rear)}", vertical=True, est=kind in EST_REAR)]
    part(name, f"구멍 {i} · {kor}", stext, fx, fy, shp, dims, bbox3(BODIES[name][2]), est)

CORNER = {(0, 0): "앞 왼쪽", (0, 1): "뒤 왼쪽", (1, 0): "앞 오른쪽", (1, 1): "뒤 오른쪽"}
for ix, cx in enumerate((0, L - BOSS_BODY[0])):
    for iy, cy in enumerate((0, W - BOSS_BODY[1])):
        bx_, by_ = BOSS_BODY
        fy0 = W - cy - by_
        shp = (f'<rect class="h" x="{px(cx):.2f}" y="{py(fy0):.2f}" width="{bx_}" height="{by_}"/>'
               f'<rect class="h" x="{px(cx):.2f}" y="{pz(BODY_H):.2f}" width="{bx_}" height="{BODY_H}"/>')
        side = px(cx + bx_) + 3 if ix == 0 else px(cx) - 3
        dims = [dim(px(cx), px(cx + bx_), py(fy0) - 3 if iy else py(fy0 + by_) + 5, fmt(bx_)),
                dim(py(fy0), py(fy0 + by_), side, fmt(by_), vertical=True),
                dim(pz(0), pz(BODY_H), side, fmt(BODY_H), vertical=True)]
        part(f"boss_{ix}{iy}", f"몸통 모서리 기둥 ({CORNER[ix, iy]})", f"{bx_}×{by_}", cx + bx_ / 2, fy0 + by_ / 2, shp, dims,
             tbox(cx, cy, 0, cx + bx_, cy + by_, BODY_H))

for i, (x, y) in enumerate(HOLE_W, 1):
    fy = W - y
    shp = (f'<circle class="h" cx="{px(x):.2f}" cy="{py(fy):.2f}" r="{POST_D / 2}"/>'
           f'<path class="c" d="M{px(x) - 5:.2f},{py(fy):.2f}h10M{px(x):.2f},{py(fy) - 5:.2f}v10"/>'
           f'<rect class="h" x="{px(x - POST_D / 2):.2f}" y="{pz(FLOOR + POST_H):.2f}" width="{POST_D}" height="{POST_H}"/>')
    dims = [dim(px(0), px(x), py(fy) + 6, fmt(x)), dim(py(0), py(fy), px(x) + 6, fmt(fy), vertical=True, est=True),
            f'<text class="d est lab" x="{px(x) + 4.5:.2f}" y="{py(fy) - 4.5:.2f}">⌀{POST_D} 어림</text>',
            dim(pz(FLOOR), pz(FLOOR + POST_H), px(x) + 7, fmt(POST_H), vertical=True)]
    part(f"post_{i}", f"기판 기둥 H{i}", f"⌀{POST_D} × {POST_H}", x, fy, shp, dims,
         tbox(x - POST_D / 2, y - POST_D / 2, FLOOR, x + POST_D / 2, y + POST_D / 2, z_top + WASHER["t"] + SCREW["head_k"]),
         est=["기둥 지름", "앞뒤 자리(기판과 뒤 벽 사이 2 mm 어림)"])

(bx0, by0), (bx1, by1) = bw(0, 0), bw(BW, BH)
fb0, fb1 = W - max(by0, by1), W - min(by0, by1)
shp = (f'<rect class="h" x="{px(min(bx0, bx1)):.2f}" y="{py(fb0):.2f}" width="{abs(bx1 - bx0):.2f}" height="{fb1 - fb0:.2f}"/>'
       f'<rect class="h" x="{px(min(bx0, bx1)):.2f}" y="{pz(z_top):.2f}" width="{abs(bx1 - bx0):.2f}" height="{PCB_T}"/>')
dims = [dim(px(min(bx0, bx1)), px(max(bx0, bx1)), py(fb1) + 6, fmt(abs(bx1 - bx0))),
        dim(py(fb0), py(fb1), px(min(bx0, bx1)) - 6, fmt(fb1 - fb0), vertical=True),
        dim(px(max(bx0, bx1)), px(L), py(fb1) + 12, fmt(L - max(bx0, bx1))),
        dim(pz(0), pz(Z_PCB), px(min(bx0, bx1)) - 6, f"밑면 {fmt(Z_PCB)}", vertical=True, est=True)]
part("board", "기판 (KiCad 외곽)", f"{fmt(abs(bx1 - bx0))}×{fmt(fb1 - fb0)}", (bx0 + bx1) / 2, (fb0 + fb1) / 2, shp, dims,
     tbox(min(bx0, bx1), min(by0, by1), Z_PCB, max(bx0, bx1), max(by0, by1), z_top), est=["앞뒤 자리", "높이(바닥 두께 어림)"])

ux0, ux1 = pico_c[0] - USB_HOLE[0] / 2, pico_c[0] + USB_HOLE[0] / 2
shp = f'<rect class="h" x="{px(ux0):.2f}" y="{pz(z_usb + USB_HOLE[1] / 2):.2f}" width="{USB_HOLE[0]}" height="{USB_HOLE[1]}"/>'
dims = [dim(px(0), px(pico_c[0]), pz(z_usb) , fmt(pico_c[0])),
        dim(pz(z_usb - USB_HOLE[1] / 2), pz(z_usb + USB_HOLE[1] / 2), px(ux1) + 4, fmt(USB_HOLE[1]), vertical=True, est=True),
        dim(px(ux0), px(ux1), pz(z_usb + USB_HOLE[1] / 2) - 3, fmt(USB_HOLE[0]), est=True)]
part("usb", "USB 구멍 (뒤 벽)", f"{USB_HOLE[0]}×{USB_HOLE[1]}", pico_c[0], 0, shp, dims,
     tbox(ux0, W - BODY_WALL, z_usb - USB_HOLE[1] / 2, ux1, W, z_usb + USB_HOLE[1] / 2), est=["구멍 크기", "높이"])

static = [
    f'<rect class="o" x="{px(0)}" y="{py(0)}" width="{L}" height="{W}"/>',
    f'<rect class="o" x="{px(0)}" y="{pz(H_ALL)}" width="{L}" height="{H_ALL}"/>',
    f'<line class="o" x1="{px(0)}" y1="{pz(BODY_H)}" x2="{px(L)}" y2="{pz(BODY_H)}"/>',
    f'<line class="h" x1="{px(BODY_WALL)}" y1="{pz(FLOOR)}" x2="{px(L - BODY_WALL)}" y2="{pz(FLOOR)}"/>',
    f'<line class="h" x1="{px(LID_WALL)}" y1="{pz(z_ceil)}" x2="{px(L - LID_WALL)}" y2="{pz(z_ceil)}"/>',
    dim(px(0), px(L), py(0) - 8, fmt(L), ext_from=py(0)),
    dim(py(0), py(W), px(0) - 8, fmt(W), vertical=True, ext_from=px(0)),
    dim(pz(0), pz(H_ALL), px(0) - 8, fmt(H_ALL), vertical=True, ext_from=px(0)),
    dim(pz(0), pz(BODY_H), px(L) + 8, f"몸통 {fmt(BODY_H)}", vertical=True, ext_from=px(L)),
    dim(pz(BODY_H), pz(H_ALL), px(L) + 8, f"뚜껑 {fmt(LID_H)}", vertical=True, ext_from=px(L)),
    dim(pz(z_ceil), pz(H_ALL), px(L) + 17, f"윗판 {fmt(LID_TOP)}", vertical=True, ext_from=px(L)),
    dim(pz(0), pz(FLOOR), px(L) + 17, f"바닥 {fmt(FLOOR)}", vertical=True, est=True, ext_from=px(L)),
    f'<text class="vt" x="{px(0)}" y="{py(0) - 17}">평면도 · 뚜껑을 위에서 (원점 = 뒤 왼쪽 모서리, 단위 mm)</text>',
    f'<text class="vt" x="{px(0)}" y="{pz(H_ALL) - 10}">정면도 · 앞에서 (점선 = 안쪽)</text>',
]
drawing = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {SVG_W} {SVG_H}" class="drawing" role="img" '
           f'aria-label="버튼박스 케이스 평면도와 정면도">{"".join(static)}{"".join(svg_parts)}{"".join(svg_pd)}</svg>')
(OUT / "drawing.svg").write_text(drawing, encoding="utf-8")

# 기판 부품의 케이스 안 자리 (기판 탭에서 케이스 3D 강조용). 높이는 그 부품 몸체가 있으면 몸체, 없으면 기판 위 2 mm 표시
REFS = {}
for ref, f in FP.items():
    if f["crt"]:
        a, b, c, d = f["crt"]
        (X0, Y0), (X1, Y1) = bw(a, b), bw(c, d)
        REFS[ref] = bbox3(BODIES[ref][2]) if ref in BODIES else tbox(X0, Y0, Z_PCB, X1, Y1, z_top + 2)
    elif ref.startswith("H"):
        x, y = bw(*f["at"])
        REFS[ref] = tbox(x - 2.2, y - 2.2, Z_PCB, x + 2.2, y + 2.2, z_top + 0.5)
print(f"도면: 부품 {len(DRAW)}개, 기판 부품 자리 {len(REFS)}개")


# ── 내보내기: three.js 는 Y 가 위 → (x, y, z) → (x, z, −y) ──
def mesh(shape):
    v, f = shape.tessellate(0.05, 0.3)
    xs = [c for p in v for c in (p.X, p.Z, -p.Y)]
    idx = [i for t in f for i in t]
    return struct.pack(f"<{len(xs)}f", *xs), struct.pack(f"<{len(idx)}I", *idx)


def glb(meshes):
    """meshes: [(이름, 꼭짓점 bytes(float32 xyz), 면 bytes(uint32))] → GLB bytes. 재질은 화면에서 이름으로 칠한다"""
    buf, views, acc, gm, nodes = bytearray(), [], [], [], []
    for name, v, i in meshes:
        xs = struct.unpack(f"<{len(v) // 4}f", v)
        views.append({"buffer": 0, "byteOffset": len(buf), "byteLength": len(v), "target": 34962})
        buf += v
        acc.append({"bufferView": len(views) - 1, "componentType": 5126, "count": len(v) // 12, "type": "VEC3",
                    "min": [min(xs[k::3]) for k in range(3)], "max": [max(xs[k::3]) for k in range(3)]})
        views.append({"buffer": 0, "byteOffset": len(buf), "byteLength": len(i), "target": 34963})
        buf += i
        acc.append({"bufferView": len(views) - 1, "componentType": 5125, "count": len(i) // 4, "type": "SCALAR"})
        gm.append({"name": name, "primitives": [{"attributes": {"POSITION": len(acc) - 2}, "indices": len(acc) - 1}]})
        nodes.append({"name": name, "mesh": len(gm) - 1})
    doc = {"asset": {"version": "2.0", "generator": "portfolio-demo exhibit-src/asm/buttonbox.py"},
           "scene": 0, "scenes": [{"nodes": list(range(len(nodes)))}], "nodes": nodes, "meshes": gm,
           "accessors": acc, "bufferViews": views, "buffers": [{"byteLength": len(buf)}]}
    j = json.dumps(doc, separators=(",", ":")).encode()
    j += b" " * (-len(j) % 4)
    return (struct.pack("<III", 0x46546C67, 2, 12 + 8 + len(j) + 8 + len(buf)) +
            struct.pack("<II", len(j), 0x4E4F534A) + j + struct.pack("<II", len(buf), 0x004E4942) + bytes(buf))


(OUT / "buttonbox.glb").write_bytes(glb([(n, *mesh(b[2])) for n, b in BODIES.items()] +
                                        [("case_wide", *mesh(wide)), ("clash", *mesh(clash))]))
info = dict(
    title="게임용 버튼박스 케이스",
    origin="직접 설계 · 기판은 KiCad 파일, 버튼 자리는 피그마 배치도에서 가져옴 · 나사·와셔·일부 스위치 깊이는 어림값",
    lead="트럭 운전 게임에 쓰는 버튼 30개짜리 상자입니다. 몸통에 기판을 고정하고, 버튼을 끼운 뚜껑을 덮을 때 "
         "스위치 뒷부분이 기판에 부딪히지 않는지 순서대로 확인했습니다.",
    cls={n: b[1] for n, b in BODIES.items()},
    steps=[{"n": n, "kind": s["kind"], "bodies": s["bodies"], **({"from": three(way(s["frm"]))} if "frm" in s else {}),
            **({"group": "lid", "lift": s["lift"]} if s["kind"] == "group" else {}), "text": s["text"]}
           for n, s in enumerate(SEQ, 1)],
    gaps=GAPS,
    problem=PROBLEM,
    draw=DRAW,
    refs=REFS,
    names=BODIES_KOR,
)
(OUT / "buttonbox.json").write_text(json.dumps(info, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(f"{len(BODIES)}개 몸체, {len(SEQ)}걸음, GLB {(OUT / 'buttonbox.glb').stat().st_size // 1024} KB")
