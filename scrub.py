"""회사 저장소에서 복사해 온 전시물 소스의 진짜 이름을 가짜로 바꾼다.
표는 scrub.local.json(git 제외, 이 PC에만). 긴 것부터 바꾼다.
사용: python scrub.py exhibit-src/facility"""
import json
import sys
from pathlib import Path

HERE = Path(__file__).parent
TEXT = {".js", ".jsx", ".css", ".html", ".json", ".md"}


def load():
    table = json.loads((HERE / "scrub.local.json").read_text(encoding="utf-8"))
    return sorted(table["replace"].items(), key=lambda kv: -len(kv[0])), table.get("banned_extra", [])


if __name__ == "__main__":
    pairs, _ = load()
    for root in map(Path, sys.argv[1:]):
        for p in root.rglob("*"):
            if p.suffix.lower() not in TEXT or not p.is_file():
                continue
            t = p.read_text(encoding="utf-8")
            new = t
            for a, b in pairs:
                new = new.replace(a, b)
            if new != t:
                p.write_text(new, encoding="utf-8")
                print("바꿈:", p)
