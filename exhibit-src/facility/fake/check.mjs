// 가짜 서버 자가 점검: node exhibit-src/facility/fake/check.mjs
import assert from "node:assert/strict";
import { handle, BLOCKED } from "./server.js";

const call = (m, p, b) => handle(m, p, b);
const total0 = call("GET", "/equipments?limit=1000").json.total;

// 상태 계산: 첫 화면 숫자 근거
const st = call("GET", "/stats").json;
assert.equal(st.total, total0);
assert.ok(st.by_status["만료"] > 0 && st.by_status["임박(D-30)"] > 0 && st.by_status["상시유효"] > 0, "상태가 섞여 있어야 함");

// 등록 → 관리번호 자동, 이력
const made = call("POST", "/equipments", { 법인: "일산", 유형: "교정", 소분류: "검사설비", 대상명: "새 측정기", 만료일: "2030-01-01" });
assert.equal(made.status, 200);
assert.match(made.json.관리번호, /^ULMI-검-\d{3}$/);
assert.equal(made.json.상태, "유효");
assert.equal(call("POST", "/equipments", { 법인: "일산" }).status, 400);

// 수정 → diff 기록, 빈 수정은 400
const id = made.json.id;
assert.equal(call("PUT", `/equipments/${id}`, { 만료일: "2000-01-01" }).json.상태, "만료");
assert.equal(call("PUT", `/equipments/${id}`, {}).status, 400);
const aud = call("GET", `/audit?equipment_id=${id}`).json.items;
assert.deepEqual(aud.map(a => a.action), ["UPDATE", "INSERT"]);

// 삭제 → 휴지통 → 복원
assert.equal(call("DELETE", `/equipments/${id}`).status, 204);
assert.equal(call("GET", `/equipments/${id}`).status, 404);
assert.ok(call("GET", "/deleted_equipments").json.items.some(r => r.id === id));
assert.equal(call("POST", `/equipments/${id}/restore`).status, 200);
assert.equal(call("GET", "/equipments?limit=1000").json.total, total0 + 1);

// 거르기: 유형들, 검색
assert.ok(call("GET", "/equipments?유형들=KC인증,KS인증").json.items.every(r => ["KC인증", "KS인증"].includes(r.유형)));
assert.ok(call("GET", "/equipments?q=lcr").json.total >= 1);

// 직생: 미보유가 실제로 잡힘(일산엔 신호 발생기가 없다)
const jik = call("GET", "/jiksaeng_summary").json.items.find(j => j.대상명.startsWith("디지털 믹서"));
assert.equal(jik.summary.미보유, 1);
assert.equal(call("GET", `/equipments/${jik.id}/jiksaeng_coverage`).status, 200);
assert.equal(call("GET", "/equipments/1/jiksaeng_coverage").status, 400);
assert.ok(call("GET", "/recalibration_chart").json.total_recal_equipments > 0);

// 없는 기능은 503 + 안내 문구(프린터 쪽이 반응하는 단어는 없어야 함)
const no = call("POST", "/serials/blocks/1/print", {});
assert.equal(no.status, 503);
assert.equal(no.json.detail, BLOCKED);
assert.ok(!BLOCKED.includes("자리표시자"));
console.log("가짜 서버 점검 통과");
