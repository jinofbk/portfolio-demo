"""GitHub Pages 용 docs/ 를 만든다 — 아티팩트용 html 에 문서 머리(doctype·charset·viewport)를 붙이고 css·js·이미지·영상을 복사.
첫 화면은 전시관: 분야별 카드, 카드마다 숏폼 영상 미리보기 + 영상 데모 + (있으면) 직접 만져 보는 전시물(exhibits/).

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
VARIANTS = [("harness_b", "전후 비교", "견적서 입력·메일 정리·보고를 전후로 비교합니다."),
            ("harness_c", "확인과 결재", "사람이 확인하는 지점을 따라갑니다.")]
# 전시관 분야(이 순서로 보임). 전시물이 없는 분야는 칸을 만들지 않는다
HALLS = [("업무 도구", ("harness_a", "bapl", "b2b", "harness", "forms", "cad", "imp", "dl", "excel")),
         ("음악", ("tabrip", "ocr"))]
# 직접 만져 보는 전시물: 영상 페이지 → (exhibits/ 아래 폴더, 열렸는지). 열리기 전엔 "준비 중" 표시만
LIVE = {"bapl": ("buyflow", True), "forms": ("facility", True)}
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
for page in INFO:  # 영상 포스터(첫 장면)
    with Image.open(HERE / "out" / "cards" / f"{page}_1.png") as im:
        im.resize((360, 640), Image.Resampling.LANCZOS).convert("RGB").save(DOCS / "img" / f"preview_{page}.jpg", quality=88)
if (HERE / "exhibits").exists():  # 직접 만져 보는 전시물(공통 띠 shell.css·shell.js 포함)
    shutil.copytree(HERE / "exhibits", DOCS / "exhibits")


def card(page):
    name, desc = INFO[page]
    live = ""
    if page in LIVE:
        folder, is_open = LIVE[page]
        live = (f'<a class="live" href="exhibits/{folder}/"><b>체험해 보기 ▶</b><small>가짜 데이터로 직접 눌러 봅니다</small></a>' if is_open
                else '<span class="live soon">체험해 보기 · 준비 중</span>')
    more = ""
    if page in VARIANT_OF:
        more = '<small>다른 구성: ' + " · ".join(f'<a href="{p}.html">{n}</a>' for p, n, _ in VARIANT_OF[page]) + '</small>'
    return f'''    <li>
      <video src="video/{page}.mp4" poster="img/preview_{page}.jpg" controls muted playsinline preload="none" width="360" height="640" aria-label="{name} 영상 미리보기"></video>
      <b>{name}</b><span>{desc}</span>{more}
      {live}<p><a href="{page}.html">영상 데모</a></p></li>'''


halls = "\n".join(f'''  <section aria-labelledby="hall{i}">
  <h2 id="hall{i}">{hall}<small>{len(pages)}점</small></h2>
  <ul class="cards">
{chr(10).join(card(p) for p in pages)}
  </ul>
  </section>''' for i, (hall, pages) in enumerate(HALLS))
(DOCS / "index.html").write_text(HEAD + f'''<title>김성진 전시관</title>
<meta name="description" content="반복 업무를 자동으로 바꾼 앱부터 음악 도구까지, 직접 만든 것들을 모은 전시관.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=IBM+Plex+Sans+KR:wght@400;700&display=swap">
<style>
:root {{ --bg: #F4F5F0; --fg: #17212B; --sub: #5B6670; --line: #D3D8CE; --card: #FFFFFF; --marker: #FFD84A }}
@media (prefers-color-scheme: dark) {{ :root {{ --bg: #12171C; --fg: #E3E7E0; --sub: #98A2AA; --line: #2E3740; --card: #1C232A; color-scheme: dark }} }}
body {{ margin: 0; background: var(--bg); color: var(--fg); font: 15px/1.6 "IBM Plex Sans KR", "Malgun Gothic", sans-serif;
  padding: 48px max(16px, env(safe-area-inset-left)) 48px max(16px, env(safe-area-inset-right)) }}
main {{ max-width: 1080px; margin: 0 auto }}
h1 {{ font: 400 34px/1.2 "Black Han Sans", sans-serif; margin: 0 0 8px }}
h1 mark {{ background: linear-gradient(transparent 58%, var(--marker) 58%); color: inherit }}
.lead {{ color: var(--sub); margin: 0 0 8px; word-break: keep-all }}
h2 {{ font-size: 21px; margin: 40px 0 14px; display: flex; align-items: baseline; gap: 10px }}
h2 small {{ font-size: 13px; font-weight: 400; color: var(--sub) }}
.cards {{ list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 16px }}
.cards li {{ background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 12px 12px 14px; display: flex; flex-direction: column; gap: 4px }}
.cards video {{ display: block; width: 100%; height: auto; aspect-ratio: 9 / 16; object-fit: cover; border-radius: 8px; background: var(--bg); margin-bottom: 8px }}
.cards b {{ font-size: 17px }}
.cards span, .cards small {{ color: var(--sub); font-size: 14px; word-break: keep-all }}
.cards small a {{ color: var(--fg) }}
.cards p {{ margin: auto 0 0; padding-top: 8px; display: flex; gap: 8px; flex-wrap: wrap }}
.cards p a, .cards .live {{ color: var(--fg); text-decoration: none; border: 1px solid var(--line); border-radius: 8px; padding: 5px 12px; font-size: 14px; font-weight: 700 }}
/* 체험 버튼은 카드 높이를 맞추느라 남는 아래 칸을 다 채운다 (가장 긴 카드에선 최소 높이) */
.cards a.live {{ flex: 1 0 auto; min-height: 84px; margin-top: 10px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
  background: var(--marker); border-color: var(--marker); color: #17212B; border-radius: 10px; text-align: center; transition: filter .15s, transform .15s }}
.cards a.live b {{ font-size: 19px }}
.cards a.live small {{ color: #17212B; opacity: .75; font-size: 13px; font-weight: 400 }}
.cards a.live:hover {{ filter: brightness(1.05); transform: translateY(-1px) }}
.cards .live.soon {{ margin-top: 10px; border-style: dashed; color: var(--sub); font-weight: 400; text-align: center }}
.cards a.live + p {{ margin-top: 0 }}
.cards a:focus-visible, .cards video:focus-visible {{ outline: 2px solid var(--fg); outline-offset: 2px }}
@media (max-width: 560px) {{ .cards {{ grid-template-columns: 1fr 1fr; gap: 10px }} .cards li {{ padding: 8px 8px 10px }}
  .cards b {{ font-size: 15px }} .cards span, .cards small {{ font-size: 13px }} .cards p a, .cards .live {{ padding: 4px 9px; font-size: 13px }}
  .cards a.live {{ min-height: 64px }} .cards a.live b {{ font-size: 16px }} .cards a.live small {{ font-size: 12px }} }}
footer {{ margin-top: 40px; color: var(--sub); font-size: 13px }}
</style>
</head>
<body>
<main>
  <h1>김성진<br><mark>전시관</mark></h1>
  <p class="lead">반복 업무를 자동으로 바꾸려고 만든 앱과, 음악을 하다 필요해서 만든 도구를 모았습니다.</p>
  <p class="lead">"체험해 보기" 전시물은 데이터가 모두 가짜이고, 위쪽 띠의 "처음으로"를 누르면 처음 상태로 돌아갑니다. 영상 속 회사·거래처·품목·금액도 예시입니다.</p>
{halls}
  <footer>소스: <a href="https://github.com/jinofbk/portfolio-demo" style="color:inherit">github.com/jinofbk/portfolio-demo</a></footer>
</main>
</body>
</html>
''', encoding="utf-8")
print("docs:", sorted(p.name for p in DOCS.iterdir()))
