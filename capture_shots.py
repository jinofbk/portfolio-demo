"""전시관 대표 카드에 쓸 체험 전시물 첫 화면 캡처. 1280×800 으로 열고 위쪽 공통 띠(36px)를 뺀 1280×764, 튜토리얼은 닫은 상태.

바이플로우는 서비스 워커라 file:// 로는 안 열린다 — 정적 서버를 먼저 띄운다 (PORTS.md 8733):
  python -m http.server 8733 -b 127.0.0.1 -d ..      (Projects 폴더에서)
실행: python capture_shots.py [기본 주소]  ->  img/shot_buyflow.jpg, img/shot_facility.jpg
"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).parent
BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8733/portfolio-demo/").rstrip("/") + "/"
BAND = 36
SHOTS = [("buyflow", "exhibits/buyflow/", "**/app/**"), ("facility", "exhibits/facility/", None)]

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for folder, path, wait_url in SHOTS:
        ctx = browser.new_context(viewport={"width": 1280, "height": 800})
        ctx.add_init_script("for (const n of ['바이플로우', '설비관리']) localStorage.setItem('museum-tour-off:' + n, '1')")
        pg = ctx.new_page()
        pg.goto(BASE + path)
        if wait_url:
            pg.wait_for_url(wait_url)
        pg.wait_for_load_state("networkidle")
        pg.wait_for_timeout(1200)
        out = HERE / "img" / f"shot_{folder}.jpg"
        pg.screenshot(path=str(out), type="jpeg", quality=85, clip={"x": 0, "y": BAND, "width": 1280, "height": 800 - BAND})
        print(out)
        ctx.close()
    browser.close()
