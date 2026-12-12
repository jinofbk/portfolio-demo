/* 다음 갱신 묶음·신청 기간 계산 — 갱신 가이드가 쓴다. 시험: node scripts/test_wave.mjs */
const 하루뒤 = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const 일자 = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const 날짜 = s => { const [y, m, d] = s.slice(0, 10).split("-").map(Number); return new Date(y, m - 1, d); };

/* 다음에 만료되는 묶음. 30일 신청 구간이 서로 겹치는 품목은 한 번에 낼 수 있다
   (= 마지막 품목 만료 30일 전 ~ 첫 품목 만료 전날). 기본료가 신청 한 건마다 붙으니 묶는 게 이득 */
export function 다음물결(목록, 오늘 = new Date()) {
  const 오늘0 = 하루뒤(오늘, 0);
  const 남은 = 목록.filter(j => j.만료일 && 날짜(j.만료일) >= 오늘0)
    .sort((a, b) => a.만료일.localeCompare(b.만료일));
  if (!남은.length) return null;
  const 첫 = 날짜(남은[0].만료일);
  const 묶음 = 남은.filter(j => 날짜(j.만료일) <= 하루뒤(첫, 29));
  const 끝 = 날짜(묶음[묶음.length - 1].만료일);
  const 시작 = 하루뒤(끝, -30), 마감 = 하루뒤(첫, -1);
  const 남은날 = d => Math.round((d - 오늘0) / 864e5);
  return { 묶음, 첫, 끝, 시작, 마감, 준비: 하루뒤(시작, -28), 시작까지: 남은날(시작), 마감까지: 남은날(마감) };
}
export { 일자 };
