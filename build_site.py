"""GitHub Pages 용 docs/ 를 만든다 — 아티팩트용 html 에 문서 머리(doctype·charset·viewport)를 붙이고 css·js·이미지·영상을 복사.
첫 화면은 전시관: 맨 위 대표 체험 카드 1~2개(FEATURED, 전시물 화면 캡처) + 모든 전시물을 분야별로 묶은 한 줄 목록과 필터.
영상 데모마다 페이지가 있고, 체험 되는 것은 직접 만져 보는 전시물(exhibits/)로도 간다.

실행: python build_site.py  ->  docs/
공개 주소: https://jinofbk.com/portfolio-demo/
"""
import shutil
from pathlib import Path
from PIL import Image

HERE = Path(__file__).parent
DOCS = HERE / "docs"
PAGES = [("harness_a", "하루의 업무가 일일보고로", "견적 메일·발주·통화가 기록되고, 보고 초안으로 모이는 과정을 따라갑니다. 설명용 재현 화면·예시 데이터."),
         ("bapl", "구매관리 웹앱", "주문한 물건이 지금 어디쯤인지 보려고 직접 만든 웹앱, 실제 화면 (데이터는 가상)"),
         ("harness", "업무 자동화", "말·메일·전화로 들어오는 일을 메신저 비서 둘이 받아 기록하고, 퇴근 전 일일보고 초안까지 (데이터는 예시). 디자인 5종"),
         ("cad", "도면 검색기", "도면 1만 3천 개를 안의 글자로 찾고, AI 가 근거를 달아 답함 (도면은 예시 그림)"),
         ("forms", "장비 목록 · 제출 서류", "장비 목록을 서류에 매번 다시 적는 일이 많아서 만듦: 목록 한 번 적으면 정부 제출 서류가 채워지고 측정기 검사 기한도 챙김"),
         ("imp", "수입 서류 점검", "첫 해외 수입을 맡았는데 서류 이름부터 몰라서 만든 점검표와 용어집"),
         ("dl", "다운로드 자동 정리", "받는 순간 파일 이름을 규칙대로 바꾸고 폴더로 나누는 크롬 확장"),
         ("excel", "엑셀 자동 정리", "양식이 제각각인 엑셀을 한 표로, 검증과 대시보드까지"),
         ("tabrip", "탭 영상 → 악보", "유튜브 기타 탭 영상을 연주할 Guitar Pro 악보로 (개인 프로젝트, 숫자는 실제 산출)"),
         ("ocr", "악보 사진 → 악보 파일", "종이 악보를 손으로 입력하기 힘들어서 만든 프로그램: 폰으로 찍으면 악보 파일이 됨 (개인 프로젝트, 요약 데모)"),
         ("b2b", "현장 IP 관리 앱", "PC 설치·교체·유지보수용 CRM, 코딩 공부 없이 Gemini CLI로 만든 첫 앱의 실제 화면 (데이터는 가상)")]
# 영상 없이 체험만 있는 전시물: (폴더, 이름, 설명). 목록 그림은 img/preview_<폴더>.jpg (360x640)
NO_VIDEO = [("asm", "유로트럭 버튼박스 조립", "직접 설계한 게임용 버튼박스 케이스를 3D로 한 단계씩 조립해 봄. 뚜껑을 덮을 때 버튼 뒷부분이 기판에 닿지 않는지 충돌 검사로 확인 (개인 실험)"),
            ("pitch", "청음 연습", "운전하면서 귀 훈련을 하려고 만든 웹앱. 계이름·음정·코드·선율·EQ 문제를 내고, 생각할 시간을 준 뒤 답을 말해 줌 (개인 프로젝트)")]
# 이 저장소 밖에 있는 전시물의 주소 (나머지 체험은 exhibits/<폴더>/)
OUTSIDE = {"pitch": "/pitch-trainer/"}
VARIANTS = [("harness_b", "전후 비교", "견적서 입력·메일 정리·보고를 전후로 비교합니다."),
            ("harness_c", "확인과 결재", "사람이 확인하는 지점을 따라갑니다.")]
# 전시관 분야(이 순서로 보임). 전시물이 없는 분야는 칸을 만들지 않는다
HALLS = [("업무 도구", ("harness_a", "bapl", "b2b", "harness", "forms", "cad", "imp", "dl", "excel")),
         ("음악", ("tabrip", "ocr", "pitch")),
         ("설계 실험", ("asm",))]
# 직접 만져 보는 전시물: 영상 페이지 → exhibits/ 아래 폴더. 대표 카드 화면은 img/shot_<폴더>.jpg (capture_shots.py 로 찍음)
LIVE = {"bapl": "buyflow", "forms": "facility"} | {k: k for k, *_ in NO_VIDEO}
# 맨 위 대표 체험 카드 1~2개: (영상 페이지, 카드 설명). 고르려면 이 줄만 바꾼다 — 1개면 전체 폭
FEATURED = [("bapl", "주문한 물건이 지금 어디쯤인지 보려고 직접 만든 웹앱. 발주부터 입고까지 미션을 따라 눌러 봅니다."),
            ("forms", "목록 한 번 적으면 제출 서류가 채워지고 측정기 검사 기한도 챙깁니다. 미션을 따라 눌러 봅니다.")]
assert 1 <= len(FEATURED) <= 2 and all(p in LIVE for p, _ in FEATURED), "대표 카드는 체험 전시물 중 1~2개"
VARIANT_OF = {"harness": VARIANTS}
HEAD = '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n' \
       '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'

if DOCS.exists():
    shutil.rmtree(DOCS)
(DOCS / "video").mkdir(parents=True)
for f in ("demo.css", "demo.js", "demo-fx.js", "harness-themes.css"):
    shutil.copy(HERE / f, DOCS / f)
shutil.copytree(HERE / "vendor", DOCS / "vendor")
shutil.copytree(HERE / "img", DOCS / "img", ignore=shutil.ignore_patterns("*.json"))
# Motion reference: preserve the historical assets and clock together.
shutil.copytree(HERE / "references" / "ocr-20261105", DOCS / "references" / "ocr-20261105")
for page, *_ in PAGES + VARIANTS:
    src = (HERE / f"{page}.html").read_text(encoding="utf-8")
    body = src.index('<div class="phone"')  # 그 앞(제목·글꼴·스타일)은 머리로
    (DOCS / f"{page}.html").write_text(HEAD + src[:body] + "</head>\n<body>\n" + src[body:] + "\n</body>\n</html>\n",
                                       encoding="utf-8")
    shutil.copy(HERE / "out" / "video" / f"{page}.mp4", DOCS / "video" / f"{page}.mp4")

INFO = {page: (name, desc) for page, name, desc in PAGES}
for page in INFO:  # 영상 포스터(첫 장면). 영상 없는 전시물의 목록 그림은 img/ 에 있어 위에서 이미 복사됨
    with Image.open(HERE / "out" / "cards" / f"{page}_1.png") as im:
        im.resize((360, 640), Image.Resampling.LANCZOS).convert("RGB").save(DOCS / "img" / f"preview_{page}.jpg", quality=88)
INFO |= {page: (name, desc) for page, name, desc in NO_VIDEO}
VIDEO = {page for page, *_ in PAGES}
if (HERE / "exhibits").exists():  # 직접 만져 보는 전시물(공통 띠 shell.css·shell.js 포함)
    shutil.copytree(HERE / "exhibits", DOCS / "exhibits")


# 픽셀 숫자: jinofbk.com 홈 전화번호와 같은 3×5칸 글꼴 (칸 사이 1칸)
DIGITS = {"0": "111 101 101 101 111", "1": "010 110 010 010 111", "2": "111 001 111 100 111", "3": "111 001 111 001 111",
          "4": "101 101 111 001 001", "5": "111 100 111 001 111", "6": "111 100 111 101 111", "7": "111 001 001 001 001",
          "8": "111 101 111 101 111", "9": "111 101 111 001 111"}


def pixel_number(n, label, cell=30):
    x, d = 0, ""
    for i, ch in enumerate(str(n)):
        x += 1 if i else 0
        for y, row in enumerate(DIGITS[ch].split()):
            d += "".join(f"M{x + k} {y}h1v1h-1z" for k, b in enumerate(row) if b == "1")
        x += 3
    return (f'<svg viewBox="0 0 {x} 5" shape-rendering="crispEdges" style="width:{x * cell}px" role="img" aria-label="{label}">'
            f'<path fill="currentColor" d="{d}"/></svg>')


def feature(page, long):
    name, folder = INFO[page][0], LIVE[page]
    return f'''    <article class="feat">
      <div class="shot"><img src="img/shot_{folder}.jpg" width="1280" height="764" alt="{name} 전시물 첫 화면"></div>
      <div class="body"><b>{name}</b><span>{long}</span>
        <p><a class="try" href="exhibits/{folder}/">체험해 보기 ▶</a><a class="vid" href="{page}.html">영상 데모 →</a></p></div>
    </article>'''


def row(page, hall):
    # 줄 전체가 영상 데모로 가는 링크(a.main 이 줄을 덮음), 노란 '체험'과 다른 구성 링크는 그 위에 따로
    name, desc = INFO[page]
    more = ""
    if page in VARIANT_OF:
        more = '<small>다른 구성: ' + " · ".join(f'<a href="{p}.html">{n}</a>' for p, n, _ in VARIANT_OF[page]) + '</small>'
    url = OUTSIDE.get(page) or f"exhibits/{LIVE.get(page)}/"
    live = f'<a class="tag" href="{url}" aria-label="{name} 체험해 보기">체험</a>' if page in LIVE else ""
    href, v = (f"{page}.html", '<span class="v" aria-hidden="true">영상 →</span>') if page in VIDEO else (url, "")
    return f'''      <li data-hall="{hall}" data-live="{int(page in LIVE)}" data-video="{int(page in VIDEO)}">
        <img src="img/preview_{page}.jpg" width="54" height="96" alt="" loading="lazy">
        <span class="txt"><a class="main" href="{href}">{name}</a><span>{desc}</span>{more}</span>
        <span class="end">{live}{v}</span></li>'''


ALL = [p for _, pages in HALLS for p in pages]
n_live = sum(p in LIVE for p in ALL)
n_video = sum(p in VIDEO for p in ALL)
# 묶음 안에서 체험 되는 줄을 위로 (나머지 순서는 그대로)
halls = "\n".join(f'''  <div class="hall" data-hall="{hall}">
    <h3>{hall}<small>{len(pages)}점</small></h3>
    <ul class="rows">
{chr(10).join(row(p, hall) for p in sorted(pages, key=lambda p: p not in LIVE))}
    </ul>
  </div>''' for hall, pages in HALLS)
pick = lambda group, label, opts: (f'<div role="group" aria-label="{label}">' +
                                   "".join(f'<button type="button" data-{group}="{k}" aria-pressed="{str(i == 0).lower()}">{t}</button>' for i, (k, t) in enumerate(opts)) + '</div>')
filters = (pick("kind", "보는 방법", [("all", f"전체 {len(ALL)}"), ("live", f"체험만 {n_live}"), ("video", f"영상만 {n_video}")]) +
           pick("hall", "분야", [("all", "모든 분야")] + [(h, h) for h, _ in HALLS]))


# 링크 미리보기 그림(og.png, 1200×630, 시안 A2): 아래 HTML 을 헤드리스 크롬으로 찍는다. 전시물 수·체험 이름이 바뀌면 HTML 이
# 달라지므로, 저장해 둔 og/og.html 과 다를 때만 다시 찍고(og/og.png) docs/ 로 복사한다
SITE_URL = "https://jinofbk.com/portfolio-demo/"
DESC = "반복 업무를 자동으로 바꾼 앱부터 음악 도구까지, 직접 만든 것들을 모은 전시관."
live_names = ", ".join(   # 이름 안에 이미 "·" 가 있어(장비 목록 · 제출 서류) 쉼표로 나눈다
INFO[p][0] for p in ALL if p in LIVE)
OG_ALT = f"김성진 포트폴리오 — 직접 만든 앱을 눌러 보는 전시관, 전시물 {len(ALL)}점 중 체험 {n_live}점"
OG_HTML = f'''<!doctype html><html lang="ko"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400&family=IBM+Plex+Sans+KR:wght@400;700&family=Noto+Sans+KR:wght@800&display=block">
<style>
html, body {{ margin: 0; width: 1200px; height: 630px; background: #0e0e0d; color: #ecebe6; overflow: hidden }}
body {{ box-sizing: border-box; padding: 64px 72px; display: flex; flex-direction: column; font-family: "IBM Plex Sans KR", sans-serif }}
.top {{ display: flex; justify-content: space-between; align-items: center }}
.who {{ display: flex; align-items: center; gap: 14px; font-size: 26px; color: #a9a8a2 }}
.who i {{ width: 14px; height: 14px; background: #ffd84a }}
.url {{ font: 20px "IBM Plex Mono", monospace; color: #8a8984 }}
h1 {{ margin: 46px 0 0; font: 800 88px/1.14 "Noto Sans KR", sans-serif; letter-spacing: -0.02em }}
p {{ margin: 26px 0 0; font-size: 28px; color: #a9a8a2; word-break: keep-all }}
.bot {{ margin-top: auto; padding-top: 26px; border-top: 1px solid #262624; display: flex; justify-content: space-between; align-items: center }}
.live {{ display: flex; align-items: center; gap: 16px; font-size: 22px; color: #a9a8a2 }}
.live b {{ background: #ffd84a; color: #0e0e0d; padding: 4px 12px; font-weight: 700 }}
.n {{ display: flex; align-items: flex-end; gap: 12px; font-size: 22px; color: #a9a8a2 }}
.n svg {{ display: block; color: #ecebe6 }}
</style></head><body>
<div class="top"><span class="who"><i></i>김성진 포트폴리오</span><span class="url">jinofbk.com/portfolio-demo</span></div>
<h1>직접 만든 앱을<br>눌러 보는 전시관</h1>
<p>구매관리 웹앱부터 3D 조립 설계까지, 가짜 데이터로 마음껏 눌러 봄</p>
<div class="bot"><span class="live"><b>체험 {n_live}</b>{live_names}</span><span class="n">{pixel_number(len(ALL), f"전시물 {len(ALL)}점", cell=8)}점 전시</span></div>
</body></html>
'''
OG_DIR = HERE / "og"
if not (OG_DIR / "og.png").exists() or not (OG_DIR / "og.html").exists() or (OG_DIR / "og.html").read_text(encoding="utf-8") != OG_HTML:
    from playwright.sync_api import sync_playwright
    OG_DIR.mkdir(exist_ok=True)
    with sync_playwright() as pw:
        br = pw.chromium.launch()
        pg = br.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
        pg.set_content(OG_HTML, wait_until="networkidle")
        pg.evaluate("document.fonts.ready")
        missing = pg.evaluate("""() => ['800 88px "Noto Sans KR"', '28px "IBM Plex Sans KR"', '20px "IBM Plex Mono"']
                                 .filter((f) => !document.fonts.check(f, '전시관 jinofbk'))""")
        assert not missing, f"og 그림 글꼴이 안 불러와짐: {missing}"   # 대체 글꼴로 찍힌 그림을 내보내지 않게
        pg.screenshot(path=str(OG_DIR / "og.png"))
        br.close()
    (OG_DIR / "og.html").write_text(OG_HTML, encoding="utf-8")
    print("og.png 다시 찍음")
shutil.copy(OG_DIR / "og.png", DOCS / "og.png")
OG_TAGS = f'''<meta property="og:type" content="website">
<meta property="og:url" content="{SITE_URL}">
<meta property="og:title" content="김성진 전시관">
<meta property="og:description" content="{DESC}">
<meta property="og:image" content="{SITE_URL}og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{OG_ALT}">
<meta name="twitter:card" content="summary_large_image">'''

(DOCS / "index.html").write_text(HEAD + f'''<title>김성진 전시관</title>
<meta name="description" content="{DESC}">
{OG_TAGS}
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+KR:wght@400;500;700&family=Noto+Serif+KR:wght@900&display=swap">
<style>
/* jinofbk.com 홈과 같은 톤: 검은 종이, 명조 제목, 픽셀 숫자. 노란색(--try)은 체험 표시와 '체험해 보기'에만 */
:root {{ color-scheme: dark; --paper: #0e0e0d; --ink: #ecebe6; --soft: #a9a8a2; --dim: #8a8984; --faint: #6b6a66; --edge: #262624;
  --card: #161615; --frame: #33332f; --try: #ffd84a; --press: 0 -1px 1px rgba(0, 0, 0, .95), 0 1px 0 rgba(255, 255, 255, .09);
  --serif: "Noto Serif KR", "Nanum Myeongjo", serif; --mono: "IBM Plex Mono", Consolas, monospace }}
body {{ margin: 0; background: var(--paper); color: var(--ink); font: 16px/1.6 "IBM Plex Sans KR", "Malgun Gothic", sans-serif;
  padding: 32px max(5vw, 16px, env(safe-area-inset-right)) 64px max(5vw, 16px, env(safe-area-inset-left)) }}
main {{ max-width: 1160px; margin: 0 auto; display: flex; flex-direction: column; gap: 56px }}
[hidden] {{ display: none !important }}   /* 필터로 숨긴 줄·묶음 (아래 display 규칙보다 앞서게) */
a {{ color: var(--ink) }}
a:focus-visible, button:focus-visible, select:focus-visible {{ outline: 2px solid var(--ink); outline-offset: 2px }}
.site {{ display: flex; justify-content: space-between; align-items: baseline; gap: 16px; flex-wrap: wrap; border-bottom: 1px solid var(--edge); padding-bottom: 8px }}
.site a {{ font: 900 20px/44px var(--serif); letter-spacing: .5em; text-decoration: none; text-shadow: var(--press) }}
.site span {{ font: 13px var(--mono); color: var(--dim) }}   /* 고정폭은 주소에만. 한글이 없는 글꼴이라 한글에 쓰면 기기마다 다른 글자로 나옴 */
.top {{ display: flex; flex-direction: row; justify-content: space-between; align-items: flex-end; gap: 40px }}
.top div {{ display: flex; flex-direction: column; gap: 16px; max-width: 640px }}
h1 {{ margin: 0; font: 900 52px/1.1 var(--serif); letter-spacing: .3em; text-shadow: var(--press) }}
.top p {{ margin: 0; font-size: 20px; word-break: keep-all }}
.count {{ margin: 0; display: flex; flex-direction: column; gap: 8px; align-items: flex-end }}
.count svg {{ display: block; max-width: 100%; height: auto }}
.count figcaption {{ font-size: 13px; color: var(--soft) }}
section {{ display: flex; flex-direction: column; gap: 16px }}
.head {{ display: flex; justify-content: space-between; align-items: baseline; gap: 16px; flex-wrap: wrap }}
h2 {{ margin: 0; font-size: 20px; font-weight: 700 }}
.head span {{ font-size: 14px; color: var(--soft); word-break: keep-all }}
.feats {{ display: grid; gap: 24px; grid-template-columns: repeat({len(FEATURED)}, minmax(0, 1fr)) }}
.feat {{ background: var(--card); border: 1px solid var(--edge); display: flex; flex-direction: column }}
.shot {{ margin: 16px 16px 0; border: 1px solid var(--frame); background: var(--ink); overflow: hidden }}
.shot img {{ display: block; width: 100%; height: auto; aspect-ratio: 1280 / 764; object-fit: cover; object-position: left top }}
.feat .body {{ padding: 16px; display: flex; flex-direction: column; gap: 6px; flex: 1 }}
.feat b {{ font-size: 20px }}
.feat span {{ color: var(--soft); font-size: 14px; word-break: keep-all }}
.feat p {{ margin: auto 0 0; padding-top: 16px; display: flex; gap: 16px; align-items: center; flex-wrap: wrap }}
.try {{ background: var(--try); color: var(--paper); font-weight: 700; font-size: 16px; text-decoration: none; padding: 12px 24px }}
.try:hover {{ filter: brightness(1.06) }}
.vid {{ font-size: 14px; line-height: 44px; color: var(--soft); text-decoration: none }}
.vid:hover {{ color: var(--ink) }}
.all {{ gap: 32px }}
.all .head {{ flex-direction: column; align-items: stretch; gap: 12px; border-top: 1px solid var(--edge); padding-top: 24px }}
.filters {{ display: flex; justify-content: space-between; gap: 12px 24px; flex-wrap: wrap }}
.filters div {{ display: flex; gap: 8px; min-width: 0 }}   /* 늘 한 줄. 안 들어가는 단추는 아래 스크립트가 "더보기"로 접음 */
.filters button, .filters select {{ flex: none; box-sizing: border-box; font: 500 14px/1.6 "IBM Plex Sans KR", "Malgun Gothic", sans-serif; height: 44px; padding: 0 16px; cursor: pointer;
  border: 1px solid var(--faint); border-radius: 0; background: var(--paper); color: var(--ink) }}
.filters button[aria-pressed="true"], .filters select.on {{ background: var(--ink); border-color: var(--ink); color: var(--paper) }}
.hall {{ display: flex; flex-direction: column; gap: 12px }}
h3 {{ margin: 0; font-size: 16px; font-weight: 700 }}
h3 small {{ font-size: 13px; font-weight: 400; color: var(--dim); margin-left: 12px }}
.rows {{ list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 40px; border-top: 1px solid var(--edge) }}
.rows li {{ position: relative; display: grid; grid-template-columns: 54px minmax(0, 1fr) auto; gap: 16px; align-items: center; padding: 12px 2px; border-bottom: 1px solid var(--edge) }}
.rows img {{ display: block; width: 54px; height: 96px; object-fit: cover; filter: grayscale(1) contrast(1.05); opacity: .85 }}
.txt {{ display: flex; flex-direction: column; gap: 2px; min-width: 0 }}
.txt span, .txt small {{ font-size: 14px; color: var(--soft); word-break: keep-all }}
.main {{ font-size: 16px; font-weight: 500; text-decoration: none }}
.main::after {{ content: ""; position: absolute; inset: 0 }}   /* 줄 어디를 눌러도 영상 데모로 */
.txt small a, .tag {{ position: relative; z-index: 1 }}
.txt small a::after, .tag::after {{ content: ""; position: absolute; inset: -12px 0 }}   /* 보이는 크기는 그대로, 누르는 높이만 44px 넘게 */
.end {{ display: flex; flex-direction: column; align-items: flex-end; gap: 6px; white-space: nowrap }}
.tag {{ background: var(--try); color: var(--paper); font-size: 13px; font-weight: 700; padding: 2px 8px; text-decoration: none }}
.tag:hover {{ filter: brightness(1.06) }}
.v {{ font-size: 13px; color: var(--dim) }}
.rows li:hover .v {{ color: var(--ink) }}
.rows li:hover img {{ opacity: 1 }}
.empty {{ margin: 0; color: var(--soft) }}
footer {{ font-size: 13px; color: var(--dim) }}
footer a {{ font-family: var(--mono); color: inherit; padding-block: 16px }}
@media (max-width: 720px) {{ .feats, .rows {{ grid-template-columns: minmax(0, 1fr) }} .top {{ flex-direction: column; align-items: flex-start }}
  .count {{ align-items: flex-start }} h1 {{ font-size: 40px }} .filters select {{ font-size: 16px }} }}   /* 고르는 칸이 16px 보다 작으면 폰이 화면을 확대함 */
</style>
</head>
<body>
<main>
  <header class="site"><a href="https://jinofbk.com/">김성진</a><span>jinofbk.com/portfolio-demo</span></header>
  <section class="top">
    <div><h1>전시관</h1><p>반복 업무를 자동으로 바꾸려고 만든 앱과, 음악을 하다 필요해서 만든 도구, 취미로 만든 것을 모았습니다.</p></div>
    <figure class="count">{pixel_number(len(ALL), f"전시물 {len(ALL)}점")}<figcaption>전시물 {len(ALL)}점 · 체험 {n_live} · 영상 {n_video}</figcaption></figure>
  </section>
  <section aria-labelledby="feat-h">
    <div class="head"><h2 id="feat-h">대표 체험 전시물</h2><span>데이터는 모두 가짜이고, 위쪽 띠의 "처음으로"를 누르면 처음 상태로 돌아갑니다.</span></div>
    <div class="feats">
{chr(10).join(feature(p, t) for p, t in FEATURED)}
    </div>
  </section>
  <section class="all" aria-labelledby="all-h">
    <div class="head"><h2 id="all-h">모든 전시물</h2><div class="filters" hidden>{filters}</div></div>
{halls}
    <p class="empty" hidden>이 조건에 맞는 전시물이 아직 없습니다.</p>
  </section>
  <footer>영상 속 회사·거래처·품목·금액은 예시 · 소스: <a href="https://github.com/jinofbk/portfolio-demo">github.com/jinofbk/portfolio-demo</a></footer>
</main>
<script>
// 필터: 보는 방법(전체/체험만/영상만) × 분야. 스크립트가 없으면 필터 줄은 숨은 채 전부 보인다
(function () {{
  var f = document.querySelector(".filters"), cur = {{ kind: "all", hall: "all" }};
  f.hidden = false;
  var rows = [].map.call(f.children, function (d) {{
    var s = document.createElement("select"); s.hidden = true; s.setAttribute("aria-label", d.getAttribute("aria-label") + " 더보기"); d.appendChild(s);
    return {{ d: d, s: s, key: d.querySelector("button").dataset.kind ? "kind" : "hall", b: [].slice.call(d.querySelectorAll("button")) }};
  }});
  // 한 줄에 들어가는 만큼만 단추로 두고 넘치는 것은 "더보기" 하나로 접는다. 몇 개를 꺼낼지는 화면 폭이 정한다
  function fit() {{
    rows.forEach(function (r) {{
      r.b.forEach(function (b) {{ b.hidden = false; }}); r.s.hidden = true;
      for (var i = r.b.length - 1; i > 0 && r.d.scrollWidth > r.d.clientWidth; i--) {{
        r.b[i].hidden = true; r.s.hidden = false;
        r.s.innerHTML = '<option value="">더보기</option>';
        r.b.slice(i).forEach(function (b) {{ r.s.add(new Option(b.textContent, b.dataset[r.key])); }});
      }}
      mark(r);
    }});
  }}
  function mark(r) {{   // 고른 것 표시. 접힌 것을 골랐으면 고르는 칸이 켜진다
    r.b.forEach(function (b) {{ b.setAttribute("aria-pressed", String(b.dataset[r.key] === cur[r.key])); }});
    r.s.value = cur[r.key]; if (r.s.selectedIndex < 0) r.s.value = "";
    r.s.classList.toggle("on", !r.s.hidden && r.s.value !== "");
  }}
  rows.forEach(function (r) {{
    r.d.addEventListener("click", function (e) {{ var b = e.target.closest("button"); if (b) pick(r, b.dataset[r.key]); }});
    r.s.addEventListener("change", function () {{ pick(r, r.s.value || cur[r.key]); }});
  }});
  fit(); addEventListener("resize", fit); if (document.fonts) document.fonts.ready.then(fit);
  function pick(r, v) {{
    cur[r.key] = v; mark(r);
    var any = false;
    document.querySelectorAll(".hall").forEach(function (h) {{
      var n = 0;
      h.querySelectorAll("li").forEach(function (li) {{
        var ok = (cur.kind !== "live" || li.dataset.live === "1") && (cur.kind !== "video" || li.dataset.video === "1") && (cur.hall === "all" || li.dataset.hall === cur.hall);
        li.hidden = !ok; if (ok) n++;
      }});
      h.hidden = !n; h.querySelector("h3 small").textContent = n + "점"; any = any || n > 0;
    }});
    document.querySelector(".empty").hidden = any;
  }}
}})();
</script>
</body>
</html>
''', encoding="utf-8")
print("docs:", sorted(p.name for p in DOCS.iterdir()))
