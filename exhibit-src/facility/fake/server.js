// 설비관리 전시용 가짜 서버. 원래 서버(FastAPI + SQLite)가 돌려주던 모양을 브라우저 메모리에서 흉내 낸다.
// 데이터는 이 모듈이 처음 읽힐 때 seed.js 에서 만들고, 새로고침하면 처음으로 돌아간다(저장하지 않음).
// 모양의 근거: 원래 저장소 scripts/routers/*.py · schema.py(v_equipments). 전시에 안 쓰는 기능은 BLOCKED 로 답한다.
import { ME, PEOPLE, ITEMS, seedEquipments, AUDIT_SEED } from "./seed.js";

const DAY = 86400000;
const ymd = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
const plusDays = (n) => ymd(today0() + n * DAY);
const stamp = (t = Date.now()) => `${ymd(t)} ${new Date(t).toTimeString().slice(0, 8)}`;

export const BLOCKED = "전시관에서는 막아 둔 기능입니다 (인쇄·파일·외부 연동)";
class HttpError extends Error { constructor(status, detail) { super(detail); this.status = status; this.detail = detail; } }
const fail = (status, detail) => { throw new HttpError(status, detail); };

// ── 저장소 ─────────────────────────────────────────────────
const db = { eq: [], deleted: [], audit: [], materials: [], items: ITEMS.map((it, id) => ({ id, ...it, 필요설비: [...it.필요설비] })) };
let nextEq = 1, nextAudit = 1, nextMat = 1;
(function seed() {
  const created = stamp(Date.now() - 200 * DAY);
  for (const r of seedEquipments()) {
    const { 시작d, 만료d, ...rest } = r;
    db.eq.push({ ...rest, 시작일: plusDays(시작d), 만료일: 만료d == null ? null : plusDays(만료d), created_at: created, updated_at: created, deleted_at: null });
    nextEq = Math.max(nextEq, r.id + 1);
  }
  // 오래된 것부터 넣어야 log() 의 unshift 로 최신이 맨 위에 온다. 시각은 근무 시간 안(9–17시)
  AUDIT_SEED.map((s, i) => [s, i]).reverse().forEach(([[ago, who, action, row_id, diff], i]) =>
    log("equipments", row_id, action, diff, who, today0() - ago * DAY + (9 + (i * 3) % 8) * 3600e3 + i * 7 * 60e3));
  [["파주", "스피커 유닛", "12인치 우퍼 유닛", "소리나무상사", -120], ["파주", "앰프 모듈", "D급 앰프 보드 400W", "다온전자", -400],
   ["일산", "함체 자재", "자작나무 합판 18T", "숲결목재", -30], ["일산", "커넥터", "스피콘 4극 커넥터", "한결부품", null]]
    .forEach(([법인, 품목군, 품명, 거래처, d]) => db.materials.push({ id: nextMat++, 법인, 품목군, 품명, 거래처, 사업자번호: null, 계산서일자: d == null ? null : plusDays(d), 비고: null }));
})();

function log(table_name, row_id, action, diff, who = ME.이름, t = Date.now()) {
  db.audit.unshift({ id: nextAudit++, table_name, row_id, action, diff, changed_by: who, changed_at: stamp(t), equipment_id: table_name === "equipments" ? row_id : null });
}

// ── 계산 필드 (v_equipments 와 같은 규칙) ───────────────────
function view(r) {
  let 잔여일 = null, 상태;
  if (r.상시유효) 상태 = "상시유효";
  else if (!r.만료일) 상태 = "미정";
  else {
    const raw = (new Date(r.만료일 + "T00:00:00").getTime() - Date.now()) / DAY;
    잔여일 = Math.trunc(raw);
    상태 = raw < 0 ? "만료" : raw <= 30 ? "임박(D-30)" : raw <= 90 ? "주의(D-90)" : "유효";
  }
  return { ...r, 잔여일, 상태, 사진수: 0, 대표사진_id: null, 대표사진: null, 명의: null };
}
const live = () => db.eq.map(view);
const byId = (id) => db.eq.find(r => r.id === Number(id));
const GROUPS = { 설비: ["교정"], 인증: ["KC인증", "KS인증", "기타인증"], 지식재산: ["지식재산"], 직생확인: ["직생확인"] };
const groupOf = (유형) => Object.keys(GROUPS).find(g => GROUPS[g].includes(유형));

// ── 직생: 품목 매칭과 필요설비 충족 ─────────────────────────
const 출처 = "가상 고시 제2026-00호 (전시용)";
const itemOut = (it) => ({ id: it.id, 경쟁제품번호: it.경쟁제품번호, 분류명: it.분류명, 세부제품: [...it.세부제품], 출처, 필요설비수: it.필요설비.length });
const itemsFor = (jik) => db.items.filter(it => it.세부제품.includes(jik.소분류) || it.분류명 === jik.대분류);
const 순위 = (v) => v.상태 === "상시유효" ? "상시유효" : v.상태 === "만료" ? "만료" : v.상태 === "임박(D-30)" ? "임박" : v.상태 === "미정" ? "미확인" : "유효";
const 급한순 = ["미보유", "지금재교정", "교정임박", "미확인", "계약", "면제", "보유"];

function coverage(needs, 법인) {
  const pool = live().filter(v => v.유형 === "교정" && !v.사용상태 && (!법인 || v.법인 === 법인));
  const lines = needs.map(name => {
    const 매칭 = pool.filter(v => v.대상명 === name).sort((a, b) => (b.잔여일 ?? 1e9) - (a.잔여일 ?? 1e9))
      .map(v => ({ id: v.id, 법인: v.법인, 유형: v.유형, 대상명: v.대상명, 관리번호: v.관리번호, 식별번호: v.식별번호, 모델_규격: v.모델_규격, 대분류: v.대분류, 만료일: v.만료일, 상태: v.상태, 잔여일: v.잔여일, 우선순위: 순위(v) }));
    const best = 매칭[0];
    const 대표상태 = !best ? "미보유" : best.상태 === "만료" ? "지금재교정" : best.상태 === "임박(D-30)" ? "교정임박" : best.상태 === "미정" ? "미확인" : "보유";
    return { 필요설비: name, 표준명: name, 설명: "", 교정불요: false, 계약이용: false, 대표상태, 매칭 };
  }).sort((a, b) => 급한순.indexOf(a.대표상태) - 급한순.indexOf(b.대표상태));
  const n = (s) => lines.filter(l => l.대표상태 === s).length;
  const summary = { 필요: lines.length, 보유: n("보유") + n("교정임박"), 만료포함: lines.filter(l => l.매칭.some(m => m.상태 === "만료")).length,
    미보유: n("미보유"), 계약이용: 0, 교정불요: 0, 지금재교정: n("지금재교정"), 교정임박: n("교정임박") };
  return { lines, summary };
}
const needsOf = (items) => [...new Set(items.flatMap(it => it.필요설비))];
const jikRows = () => live().filter(v => v.유형 === "직생확인");
const matchedOut = (items) => items.map(it => ({ id: it.id, 분류명: it.분류명, 경쟁제품번호: it.경쟁제품번호, 세부제품수: it.세부제품.length, 고시쪽: null, 고시끝쪽: null }));

// ── 경로 ───────────────────────────────────────────────────
const routes = [];
const on = (method, pattern, fn) => routes.push({ method, re: new RegExp("^" + pattern.replace(/\{(\w+)\}/g, "(?<$1>[^/]+)") + "$"), fn });

// 로그인: 전시용 사용자로 들어와 있다. 로그아웃하면 아무 아이디로나 다시 들어온다
let loggedIn = true;
on("GET", "/auth/me", () => loggedIn ? { 로그인: true, ...ME } : { 로그인: false });
on("POST", "/auth/login", () => { loggedIn = true; return { ...ME }; });
on("POST", "/auth/logout", () => { loggedIn = false; return { ok: true }; });
on("POST", "/auth/password", () => fail(400, "전시관에서는 비밀번호를 바꿀 수 없습니다"));

// 설비
const SORTS = ["만료일", "잔여일", "대상명", "created_at", "법인", "유형"];
const EQ_FILTERS = ["법인", "유형", "대분류", "제품군", "소분류", "용도", "사용상태", "상태"];
on("GET", "/equipments", ({ q }) => {
  let rows = live();
  for (const k of EQ_FILTERS) {
    const v = q.get(k);
    if (!v) continue;
    if (k === "대분류" && q.get("생산설비공용") === "1") rows = rows.filter(r => r.대분류 === v || r.소분류 === "생산설비");
    else rows = rows.filter(r => String(r[k] ?? "") === v);
  }
  if (q.get("유형들")) { const s = q.get("유형들").split(","); rows = rows.filter(r => s.includes(r.유형)); }
  const text = (q.get("q") || "").trim().toLowerCase();
  if (text) rows = rows.filter(r => ["대상명", "식별번호", "모델_규격", "용도", "비고", "비고2", "증빙_성적서번호", "발급_교정기관", "소분류", "관리번호", "구관리번호"]
    .some(k => String(r[k] ?? "").toLowerCase().includes(text)));
  const sort = SORTS.includes(q.get("sort")) ? q.get("sort") : "만료일";
  const dir = q.get("order") === "desc" ? -1 : 1;
  rows.sort((a, b) => {   // 전시용: 빈 값은 늘 뒤로(원래 서버는 앞으로 감 — 첫 화면 "조치 필요"가 비지 않게)
    const x = a[sort], y = b[sort];
    if (x == null && y == null) return a.id - b.id;
    if (x == null) return 1;
    if (y == null) return -1;
    return (typeof x === "number" ? x - y : String(x).localeCompare(String(y))) * dir;
  });
  const limit = Math.min(Number(q.get("limit") || 100), 1000), offset = Number(q.get("offset") || 0);
  return { total: rows.length, limit, offset, items: rows.slice(offset, offset + limit) };
});
on("GET", "/equipments/{id}", ({ p }) => {
  const r = byId(p.id);
  if (!r) fail(404, "설비 없음");
  const v = view(r);
  const 직생매칭 = v.유형 === "교정" ? db.items.filter(it => it.필요설비.includes(v.대상명)).map(it => ({
    item_id: it.id, 경쟁제품번호: it.경쟁제품번호, 분류명: it.분류명, 세부제품: [...it.세부제품], 출처, 매칭설비: v.대상명,
    보유직생설비: jikRows().filter(j => j.법인 === v.법인 && itemsFor(j).includes(it)).map(j => ({ id: j.id, 대상명: j.대상명, 법인: j.법인, 만료일: j.만료일, 상태: j.상태, 잔여일: j.잔여일 })),
  })) : [];
  return { equipment: v, photos: [], certs: [], 직생매칭 };
});
const EDITABLE = ["법인", "유형", "관리번호", "대분류", "소분류", "대상명", "식별번호", "모델_규격", "용도", "발급_교정기관", "시작일", "만료일", "상시유효",
  "증빙_성적서번호", "비고", "비고2", "사용상태", "구입년도", "제품군", "관리책임_정", "관리책임_부", "명의코드", "구관리번호"];
const clean = (body) => { const o = {}; for (const k of EDITABLE) if (k in body) o[k] = body[k] === "" ? null : body[k]; if ("상시유효" in o) o.상시유효 = o.상시유효 ? 1 : 0; return o; };
on("POST", "/equipments", ({ body }) => {
  const f = clean(body);
  if (!f.법인 || !f.유형 || !f.대상명) fail(400, "법인·유형·대상명은 꼭 적어야 합니다");
  const kind = f.소분류 === "생산설비" ? "생" : f.소분류 === "설비사용계약" ? "계" : "검";
  if (!f.관리번호 && (f.유형 === "교정" || ["검사설비", "생산설비", "설비사용계약"].includes(f.소분류))) {
    const head = `${f.법인 === "일산" ? "ULMI" : "ULMP"}-${kind}-`;
    const n = Math.max(0, ...db.eq.filter(r => (r.관리번호 || "").startsWith(head)).map(r => Number(r.관리번호.slice(head.length)) || 0)) + 1;
    f.관리번호 = head + String(n).padStart(3, "0");
  }
  const row = { id: nextEq++, ...Object.fromEntries(EDITABLE.map(k => [k, null])), 상시유효: 0, ...f, created_at: stamp(), updated_at: stamp(), deleted_at: null };
  db.eq.push(row);
  log("equipments", row.id, "INSERT", { 대상명: row.대상명, 법인: row.법인, 유형: row.유형 });
  const { 명의, ...out } = view(row);
  return out;
});
on("PUT", "/equipments/{id}", ({ p, body }) => {
  const r = byId(p.id);
  if (!r) fail(404, "설비 없음");
  const f = clean(body);
  if (!Object.keys(f).length) fail(400, "수정할 필드 없음");
  const diff = {};
  for (const [k, v] of Object.entries(f)) if (r[k] !== v) { diff[k] = [r[k], v]; r[k] = v; }
  r.updated_at = stamp();
  if (Object.keys(diff).length) log("equipments", r.id, "UPDATE", diff);
  const { 명의, ...out } = view(r);
  return out;
});
on("DELETE", "/equipments/{id}", ({ p }) => {
  const i = db.eq.findIndex(r => r.id === Number(p.id));
  if (i < 0) fail(404, "설비 없음");
  const [r] = db.eq.splice(i, 1);
  r.deleted_at = stamp();
  db.deleted.unshift(r);
  log("equipments", r.id, "DELETE", { 대상명: r.대상명 });
  return null;
});
on("GET", "/deleted_equipments", () => ({ items: db.deleted.map(({ id, 대상명, 관리번호, 법인, 유형, deleted_at }) => ({ id, 대상명, 관리번호, 법인, 유형, deleted_at })) }));
on("POST", "/equipments/{id}/restore", ({ p }) => {
  const i = db.deleted.findIndex(r => r.id === Number(p.id));
  if (i < 0) fail(409, "삭제된 설비가 아닙니다");
  const [r] = db.deleted.splice(i, 1);
  r.deleted_at = null;
  db.eq.push(r);
  log("equipments", r.id, "RESTORE", { 대상명: r.대상명 });
  return { ok: true, id: r.id };
});

// 통계·이력·상태
on("GET", "/stats", () => {
  const rows = live();
  const count = (list, key) => list.reduce((o, r) => ((o[r[key] ?? ""] = (o[r[key] ?? ""] || 0) + 1), o), {});
  const by_갈래상태 = {}, 갈래 = {};
  for (const g of Object.keys(GROUPS)) { const list = rows.filter(r => groupOf(r.유형) === g); by_갈래상태[g] = count(list, "상태"); 갈래[g] = list.length; }
  return { total: rows.length, photos: 0, qr: null, by_status: count(rows, "상태"), by_갈래상태, 갈래, by_법인: count(rows, "법인"), by_유형: count(rows, "유형"),
    by_대분류: {}, by_군: {}, by_경쟁제품: {}, by_제품군: {}, by_사용상태: count(rows, "사용상태"), 외주계약: 0 };
});
on("GET", "/audit", ({ q }) => {
  let items = db.audit;
  const eid = q.get("equipment_id"), table = q.get("table_name"), action = q.get("action"), user = q.get("user"), text = q.get("q");
  if (eid) items = items.filter(a => a.equipment_id === Number(eid));
  if (table) items = items.filter(a => a.table_name === table);
  if (action) items = items.filter(a => a.action === action);
  if (user) items = items.filter(a => a.changed_by === user);
  const name = (a) => (byId(a.row_id) || db.deleted.find(r => r.id === a.row_id) || {}).대상명 || "";
  if (text) items = items.filter(a => name(a).includes(text) || JSON.stringify(a.diff).includes(text));
  const limit = Math.min(Number(q.get("limit") || 50), 500), offset = Number(q.get("offset") || 0);
  return { total: items.length, users: [...new Set(db.audit.map(a => a.changed_by))], 계정: PEOPLE,
    items: items.slice(offset, offset + limit).map(a => ({ ...a, 대상: name(a) })) };
});
on("GET", "/backup/status", () => ({ 경고: false }));
on("GET", "/gosi/status", () => ({ 경고: false }));
on("GET", "/export/options", () => ({ sheets: [{ key: "eq", label: "설비 목록 (전시관에서는 내려받기 막힘)", kind: "eq" }], eq_cols: ["관리번호", "법인", "대상명", "만료일", "상태"], jik_cols: [] }));

// 직생
on("GET", "/jiksaeng_summary", () => {
  const items = jikRows().map(j => {
    const its = itemsFor(j);
    const { summary } = coverage(needsOf(its), j.법인);
    delete summary.교정임박;   // 원래 서버도 이 목록에선 안 줌
    return { id: j.id, 법인: j.법인, 대상명: j.대상명, 대분류: j.대분류, 제품군: j.제품군, 시작일: j.시작일, 만료일: j.만료일, 잔여일: j.잔여일, 상태: j.상태,
      matched_items: matchedOut(its), summary, 정답지경고: "" };
  });
  return { total: items.length, items };
});
on("GET", "/jiksaeng_summary/{id}/coverage", ({ p }) => {
  const j = jikRows().find(r => r.id === Number(p.id));
  if (!j) fail(404, "직생확인 설비가 아닙니다");
  const its = itemsFor(j);
  const { lines, summary } = coverage(needsOf(its), j.법인);
  return { id: j.id, 대상명: j.대상명, 법인: j.법인, matched_items: matchedOut(its).map(({ id, 분류명, 경쟁제품번호 }) => ({ id, 분류명, 경쟁제품번호 })), summary, 줄수: lines.length,
    coverage: lines.map(l => ({ ...l, 품목: its.filter(it => it.필요설비.includes(l.필요설비)).map(it => it.경쟁제품번호) })) };
});
on("GET", "/equipments/{id}/jiksaeng_coverage", ({ p }) => {
  const r = byId(p.id);
  if (!r || r.유형 !== "직생확인") fail(400, "직생확인 설비가 아닙니다");
  const v = view(r);
  return { equipment: { id: v.id, 법인: v.법인, 대상명: v.대상명, 소분류: v.소분류, 만료일: v.만료일, 잔여일: v.잔여일, 상태: v.상태 },
    matches: itemsFor(v).map(it => { const { lines, summary } = coverage(it.필요설비, v.법인); return {
      item: { id: it.id, 경쟁제품번호: it.경쟁제품번호, 분류명: it.분류명, 세부제품: [...it.세부제품], 매칭세부제품: it.세부제품.filter(s => s === v.소분류), 수동연결: false, 분류명매칭: it.분류명 === v.대분류, 출처 },
      요약: {}, 증빙: {}, 필요설비_수정됨: false, coverage: lines, summary }; }) };
});
on("GET", "/recalibration_chart", () => {
  const jiks = jikRows();
  const needy = live().filter(v => v.유형 === "교정" && !v.사용상태 && ["만료", "임박(D-30)", "주의(D-90)"].includes(v.상태));
  const uses = (j, v) => j.법인 === v.법인 && needsOf(itemsFor(j)).includes(v.대상명);
  const by_equipment = needy.map(v => {
    const affected = jiks.filter(j => uses(j, v)).map(j => ({ jiksaeng_id: j.id, 대상명: j.대상명, 법인: j.법인, 갱신일: j.만료일, 잔여일: j.잔여일 }));
    return { id: v.id, 법인: v.법인, 대상명: v.대상명, 식별번호: v.식별번호, 모델_규격: v.모델_규격, 만료일: v.만료일, 상태: v.상태, 잔여일: v.잔여일,
      affected_jiksaeng: affected, impact_count: affected.length, min_jiksaeng_dday: affected.length ? Math.min(...affected.map(a => a.잔여일 ?? 1e9)) : null };
  }).filter(e => e.impact_count).sort((a, b) => (a.잔여일 ?? 0) - (b.잔여일 ?? 0));
  const by_jiksaeng = jiks.map(j => {
    const recal = needy.filter(v => uses(j, v)).map(v => ({ id: v.id, 대상명: v.대상명, 식별번호: v.식별번호, 만료일: v.만료일, 상태: v.상태 }));
    return { id: j.id, 법인: j.법인, 대상명: j.대상명, 갱신일: j.만료일, 잔여일: j.잔여일, recal_equipments: recal, recal_count: recal.length };
  }).filter(j => j.recal_count);
  return { by_equipment, by_jiksaeng, total_recal_equipments: by_equipment.length, total_affected_jiksaeng: by_jiksaeng.length };
});
on("GET", "/renewal_batch", ({ q }) => {
  const ids = (q.get("ids") || "").split(",").map(Number);
  const picked = jikRows().filter(j => ids.includes(j.id));
  if (!picked.length) fail(404, "고른 직생이 없습니다");
  const 법인별 = [...new Set(picked.map(j => j.법인))].map(법인 => {
    const js = picked.filter(j => j.법인 === 법인);
    const { lines } = coverage(needsOf(js.flatMap(itemsFor)), 법인);
    const 교정 = lines.flatMap(l => l.매칭.slice(0, 1).map(m => ({ id: m.id, 대상명: m.대상명, 관리번호: m.관리번호, 식별번호: m.식별번호, 대분류: m.대분류, 만료일: m.만료일, 잔여일: m.잔여일,
      필요설비: [l.필요설비], 직생: js.filter(j => needsOf(itemsFor(j)).includes(l.필요설비)).map(j => j.대상명), 대체있음: l.매칭.length > 1, 같은종류: false,
      후보: l.매칭.slice(1).map(c => ({ id: c.id, 대상명: c.대상명, 관리번호: c.관리번호, 대분류: c.대분류, 만료일: c.만료일, 잔여일: c.잔여일, 우선순위: c.우선순위 })) })));
    return { 법인, 직생: js.map(j => ({ id: j.id, 대상명: j.대상명, 제품군: j.제품군, 갱신일: j.만료일, 잔여일: j.잔여일 })), 교정,
      군별: 교정.reduce((o, e) => ((o[e.대분류 || "기타"] = (o[e.대분류 || "기타"] || 0) + 1), o), {}),
      미보유: lines.filter(l => l.대표상태 === "미보유").map(l => ({ 필요설비: l.필요설비, 직생: js.map(j => j.대상명) })), 공통서류: [], 품목서류: [] };
  });
  return { 기준일: plusDays(0), 법인별 };
});
// 설비 비교: 열 = (직생, 품목), 줄 = 필요설비마다 고른 교정 설비. 한 설비가 여러 열을 채우면 겸용
on("GET", "/jiksaeng/compare", ({ q }) => {
  const ids = (q.get("ids") || "").split(",").map(Number);
  const columns = [], rows = new Map();
  for (const j of jikRows().filter(r => ids.includes(r.id))) for (const it of itemsFor(j)) {
    const colId = `${j.id}-${it.id}`;
    const { lines, summary } = coverage(it.필요설비, j.법인);
    columns.push({ id: colId, 대상명: j.대상명, 법인: j.법인, 제품군: j.제품군, 잔여일: j.잔여일, 상태: j.상태, item_id: it.id, 경쟁제품번호: it.경쟁제품번호, 고시쪽: null,
      필요: summary.필요, 보유: summary.보유, 충돌: false });
    for (const l of lines) {
      const m = l.매칭[0];
      const key = m ? `e${m.id}` : `x${j.법인}-${l.필요설비}`;
      const 상태 = !m ? "미보유" : m.우선순위 === "만료" || m.우선순위 === "임박" ? "재교정" : m.우선순위 === "미확인" ? "미확인" : "유효";
      if (!rows.has(key)) rows.set(key, { key, kind: m ? "설비" : "미보유", 설비id: m?.id ?? null, 이름: m ? m.대상명 : l.필요설비, 관리번호: m?.관리번호 ?? null,
        식별번호: m?.식별번호 ?? null, 만료일: m?.만료일 ?? null, 상태: m?.상태 ?? null, 잔여일: m?.잔여일 ?? null, cells: {}, 군들: [], 충돌: false, 상태칸: 상태 });
      const r = rows.get(key);
      r.cells[colId] = { 상태, 필요설비: l.필요설비 };
      if (!r.군들.includes(j.제품군)) r.군들.push(j.제품군);
    }
  }
  const 설비행 = [...rows.values()].map(({ 상태칸, ...r }) => {
    const 품목수 = Object.keys(r.cells).length;
    return { ...r, 품목수, 판정: 상태칸 !== "유효" ? 상태칸 : 품목수 >= 2 ? "겸용" : "유효" };
  });
  const n = (k) => 설비행.filter(r => r.판정 === k).length;
  return { columns, rows: [], 겸용수: n("겸용"), 양군겸용수: 0, 설비행,
    요약: { 설비: 설비행.filter(r => r.kind === "설비").length, 겸용: n("겸용"), 충돌: 0, 미보유: n("미보유"), 재교정: n("재교정") } };
});
on("GET", "/jiksaeng/items", ({ q }) => {
  const text = q.get("q") || "";
  const items = db.items.filter(it => !text || it.분류명.includes(text) || it.세부제품.some(s => s.includes(text))).map(itemOut);
  return { total: items.length, items };
});
on("GET", "/jiksaeng/items/{id}", ({ p }) => {
  const it = db.items[Number(p.id)];
  if (!it) fail(404, "품목 없음");
  return { ...itemOut(it), 요약: { 정의: `${it.분류명}을(를) 직접 만드는 데 필요한 조건 (전시용 요약)`, 생산공장: "자가 또는 임차 공장", 생산시설: "", 생산인력: "생산직 2명 이상 (전시용 예시)",
      생산공정_전체: "", 생산공정_필수: "조립 → 검사", 기타: "", 증빙: {} },
    문서: {}, 짝판본: null, 필요설비: it.필요설비.map(명 => ({ 명, 표준명: 명, 설명: "" })), 생산시설상세: [], 생산공정상세: [], 원본문서: false, 원문쪽: null };
});
on("GET", "/jiksaeng/items/{id}/coverage", ({ p, q }) => {
  const it = db.items[Number(p.id)];
  if (!it) fail(404, "품목 없음");
  const { lines, summary } = coverage(it.필요설비, q.get("법인") || null);
  return { item: { id: it.id, 경쟁제품번호: it.경쟁제품번호, 분류명: it.분류명, 세부제품: [...it.세부제품], 출처 }, 요약: {}, 증빙: {}, 필요설비_수정됨: false, coverage: lines, summary };
});
on("PUT", "/jiksaeng/items/{id}/needs", ({ p, body }) => {
  const it = db.items[Number(p.id)];
  if (!it) fail(404, "품목 없음");
  it.필요설비 = [...(body.필요설비 || [])];
  return { ok: true, key: it.경쟁제품번호, 필요설비: it.필요설비 };
});
on("DELETE", "/jiksaeng/items/{id}/needs", ({ p }) => { const it = db.items[Number(p.id)]; if (it) it.필요설비 = [...ITEMS[it.id].필요설비]; return { ok: true }; });
on("GET", "/jiksaeng/precheck/names", () => db.items.flatMap(it => it.세부제품).sort());
on("GET", "/jiksaeng/factory", () => ({}));

// 서류·제출 자료: 전시관에선 비어 있음
on("GET", "/documents/forms", () => ({ forms: [] }));
on("GET", "/submission_docs", () => ({ total: 0, items: [], states: ["없음", "준비중", "완료", "해당없음"], done: 0, countable: 0 }));
on("GET", "/submit-docs", () => ({ items: [], 받을서류: [], 갱신필요: [], 폴더: "" }));
on("GET", "/submit-docs/rules", () => ({ own: [], whole: [], link: [], index: "" }));
on("GET", "/submit-docs/vendors", () => []);

// 원부자재
const matOut = (m) => {
  const 계산서상태 = !m.계산서일자 ? "일자없음" : (Date.now() - new Date(m.계산서일자).getTime()) / DAY > 365 ? "1년초과" : "유효";
  return { ...m, 계산서상태, 첨부수: 0 };
};
on("GET", "/materials", ({ q }) => {
  const g = q.get("품목군"), text = q.get("q");
  const items = db.materials.filter(m => (!g || m.품목군 === g) && (!text || [m.품명, m.거래처].some(s => (s || "").includes(text)))).map(matOut);
  return { total: items.length, items, 품목군목록: [...new Set(db.materials.map(m => m.품목군))] };
});
const MAT = ["법인", "품목군", "품명", "거래처", "사업자번호", "계산서일자", "비고"];
const matClean = (b) => Object.fromEntries(MAT.filter(k => k in b).map(k => [k, b[k] === "" ? null : b[k]]));
on("POST", "/materials", ({ body }) => { const m = { id: nextMat++, ...Object.fromEntries(MAT.map(k => [k, null])), ...matClean(body) }; db.materials.push(m); log("materials", m.id, "INSERT", { 품명: m.품명 }); return matOut(m); });
on("PUT", "/materials/{id}", ({ p, body }) => { const m = db.materials.find(x => x.id === Number(p.id)); if (!m) fail(404, "자재 없음"); Object.assign(m, matClean(body)); return matOut(m); });
on("DELETE", "/materials/{id}", ({ p }) => { db.materials = db.materials.filter(x => x.id !== Number(p.id)); return null; });
on("GET", "/materials/{id}/files", () => ({ items: [] }));

// 휴대폰 첫 화면이 읽는 KC 시리얼 현황(시리얼 기능 자체는 막음)
// ponytail: KC 시리얼은 빈 목록만(라벨 인쇄·프린터가 본체라 전시에서 뺌). 보여 주려면 라벨·블록 가짜 데이터부터
on("GET", "/serials/stats", () => ({ 상태별: {}, 발급가능라벨: 0, 타사수: 0, 최근발급: [], 제품군별: {}, 명의별: {}, 블록수: 0, 출고건수: 0 }));
on("GET", "/serials/labels", () => ({ items: [], 명의목록: [], 제품군목록: [] }));
on("GET", "/serials/blocks", () => ({ items: [] }));
on("GET", "/serials/projects", () => ({ items: [], 명의별: {} }));
on("GET", "/serials/units", () => ({ total: 0, items: [] }));
on("GET", "/serials/shipments", () => ({ items: [] }));
on("GET", "/serials/route-check", () => ({ 부족합계: 0, 사업별: [], 수주오류: "전시관에는 발주 앱 연결이 없습니다" }));

// ── 진입점 ─────────────────────────────────────────────────
// 돌려주는 값: { status, json }. 맞는 경로가 없으면 503(막아 둔 기능)
export function handle(method, path, body) {
  const url = new URL(path, "http://x");
  const pathname = decodeURIComponent(url.pathname);
  for (const r of routes) {
    if (r.method !== method) continue;
    const m = r.re.exec(pathname);
    if (!m) continue;
    try {
      const json = r.fn({ p: m.groups || {}, q: url.searchParams, body: body || {} });
      return { status: json === null ? 204 : 200, json };
    } catch (e) {
      if (e instanceof HttpError) return { status: e.status, json: { detail: e.detail } };
      throw e;
    }
  }
  return { status: 503, json: { detail: BLOCKED } };
}
