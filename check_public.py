"""공개 폴더에 진짜 이름·사내 정보가 남았는지 검사. 하나라도 있으면 종료 코드 1.
금지어 = scrub.local.json 의 바꾸기 표 왼쪽 + banned_extra (git 제외 파일). 형식 검사(사내 IP·사업자번호·전화)는 여기 코드에.
사용: python check_public.py            (기본: exhibit-src exhibits docs/exhibits)"""
import re
import sys
from pathlib import Path

from scrub import load

HERE = Path(__file__).parent
TEXT = {".js", ".jsx", ".css", ".html", ".json", ".md", ".py", ".txt", ".map"}
FORMS = {
    "사내IP": re.compile(r"\b(?:192\.168|10\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}\b"),
    "사업자번호": re.compile(r"\b\d{3}-\d{2}-\d{5}\b"),
    "전화": re.compile(r"\b0\d{1,2}-\d{3,4}-\d{4}\b"),
}
ALLOWED_PHONE = {"010-0000-0000", "010-1234-5678", "02-000-0000"}  # 가짜 데이터용
# MIT 조건상 원저작권 표시를 그대로 둬야 하는 파일(12-12 사용자 결정 (가)). 이 이름의 파일만 금지어 검사에서 뺀다
LICENSE_KEEP = "LICENSE.upstream"


def main(roots):
    pairs, extra = load()
    words = [a for a, _ in pairs if a != "stc-"] + extra  # 'stc-' 는 바꾸기용 조각(단어 경계 없음)이라 금지어에선 'STC' 로 충분
    bad = 0
    for root in roots:
        for p in Path(root).rglob("*"):
            if not p.is_file() or "node_modules" in p.parts or (p.suffix.lower() not in TEXT and not p.name.startswith("LICENSE")):
                continue
            t = p.read_text(encoding="utf-8", errors="ignore")
            for w in ([] if p.name == LICENSE_KEEP else words):
                n = t.count(w)
                if n:
                    print(f"금지어 {n}회: {p}  ({w[:1]}…)")  # 진짜 이름을 화면 기록에 남기지 않으려고 첫 글자만
                    bad += n
            for k, rx in FORMS.items():
                hits = [m for m in rx.findall(t) if not (k == "전화" and m in ALLOWED_PHONE)]
                if hits:
                    print(f"{k} {len(hits)}회: {p}")
                    bad += len(hits)
    print("통과" if not bad else f"실패: {bad}건")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:] or [d for d in ("exhibit-src", "exhibits", "docs/exhibits") if (HERE / d).exists()]))
