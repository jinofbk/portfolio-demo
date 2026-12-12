export const STATUS_COLORS = {
  "만료": "만료",
  "임박(D-30)": "임박",
  "주의(D-90)": "주의",
  "유효": "유효",
  "상시유효": "상시",
  "미정": "미정",
};

export function fmtDate(s) {
  if (!s) return "—";
  return s.slice(0, 10);
}

export function fmtRemain(d) {
  if (d == null) return "";
  if (d < 0) return `D+${-d}`;
  if (d === 0) return "D-Day";
  return `D-${d}`;
}

// 군(대분류) 약칭 — 전자정보통신군→전자통신, 전기군→전기
export function gunLabel(g) {
  if (!g) return "";
  return g.replace("전자정보통신군", "전자통신").replace("전기군", "전기").replace("금속군", "금속");
}

// ─── 서식 편집 (.ezpx) ──────────────────────────────────
// 서식을 새로 그리지 않는다. 이미 검증된 배치·폰트·KC 마크는 그대로 두고
// 글자·크기·좌표만 고친다. 저장하면 서버가 XML 의 그 자리만 갈아끼운다.
const DOT = 25.4 / 300;                       // 1 dot = 0.0847mm

export const mm = (dot) => (dot * DOT).toFixed(1);

export const dot = (밀리) => Number(밀리) / DOT;

// 이번 달 (YYYY-MM). toISOString 은 UTC 라 월초 새벽에 지난달이 나올 수 있어 직접 만든다
export function thisMonth() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

/* n개월 뒤 (YYYY-MM). 제조년월 입력칸의 max — 서버의 MFG_AHEAD_MAX 와 맞춘다 */
export function monthsAhead(n) {
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

/* 화면에 보이는 값 — DB 유형값 '직생확인' 은 그대로 두고 글자만 풀어 쓴다(다른 사람이 보는 화면, 2026-11-09) */
export const 표시 = (v) => (v === "직생확인" ? "직접생산확인" : v);
