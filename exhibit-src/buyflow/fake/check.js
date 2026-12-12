// 가짜 서버 자가 점검: node exhibit-src/buyflow/build.mjs --check
// 화면을 전부 그려 보고(서식 오류·undefined·NaN 찾기) 전시 흐름(확정 → 발주서 → 결재 → 입고)을 한 번 돈다.
import assert from "node:assert/strict";
import { handle, fresh, S } from "./server.js";
import { render } from "./render.js";
import { USER } from "./seed.js";

fresh();
const fd = (o = {}) => { const f = new FormData(); for (const [k, v] of Object.entries(o)) (Array.isArray(v) ? v : [v]).forEach(x => f.append(k, String(x))); return f; };
const call = (method, path, form = {}, json = null) => {
  const [p, qs] = path.split("?");
  const q = Object.fromEntries(new URLSearchParams(qs || ""));
  return handle({ method, path: p, q, form: fd(form), json, embed: q.embed === "1" });
};
const show = (path) => {
  const out = call("GET", path);
  assert.ok(out.html, `${path}: 화면이 아님 ${JSON.stringify(out).slice(0, 200)}`);
  const [tpl, ctx] = out.html;
  const q = Object.fromEntries(new URLSearchParams(path.split("?")[1] || ""));
  Object.defineProperty(q, "toString", { value: () => path.split("?")[1] || "", enumerable: false });
  const html = render(tpl, { embed: false, ...ctx, request: { url: { path: path.split("?")[0] }, query_params: q, headers: { "user-agent": "node" }, state: { user: USER } } });
  const text = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
  for (const bad of ["undefined", "NaN", "[object Object]", "2,0,2"]) assert.ok(!text.includes(bad), `${path}: 글자에 '${bad}' — ${text.slice(Math.max(0, text.indexOf(bad) - 80), text.indexOf(bad) + 40).replace(/\s+/g, " ")}`);
  return html;
};

const PAGES = ["/", "/?status=awaiting", "/flow", "/flow?show=all", "/dashboard", "/projects", "/projects/PJ000001", "/plans", "/plans/PJ000003", "/plans/PJ000001",
  "/orders/new", "/orders/1", "/orders/6", "/orders/6/edit", "/vendors", "/vendors/new", "/vendors/1/edit", "/items", "/items?category=스피커", "/items/new", "/items/1/edit"];
for (const p of PAGES) show(p);
assert.ok(show("/orders/1?embed=1").includes("orders"));
assert.ok(call("GET", "/purchases").blocked);

// 메뉴: 발주서 화면에서 '발주서' 메뉴가 켜짐(묶음 (a,b) 고친 것 확인)
assert.match(show("/"), /nav-item[^>]*is-active[^>]*>[\s\S]{0,400}발주서/);

// 1) 한울교회 발주계획: 확정 4줄 → 거래처 3곳 발주서
const before = S.orders.length;
const made = call("POST", "/plans/PJ000003/orders");
assert.match(decodeURIComponent(made.redirect), /발주서 3건 만듦/);
assert.equal(S.orders.length, before + 3);
const plan = show("/plans/PJ000003");
assert.ok(!plan.includes("견적서 0개"), "빈 목록이 참으로 그려짐(파이썬 참·거짓)");
assert.match(plan, /발주 4/);   // 확정 4줄이 '발주' 상태로
assert.match(decodeURIComponent(call("POST", "/plans/PJ000003/orders").redirect), /만들 줄 없음/);   // 두 번 눌러도 중복 없음

// 2) 결재: 새 발주서 3건 일괄 결재
const fresh3 = S.orders.slice(-3).map(o => o.id);
call("POST", "/orders/bulk-approve", { ids: fresh3.join(",") });
assert.ok(S.orders.slice(-3).every(o => o.status === "승인완료"));

// 3) 입고: 파워앰프 4대 중 2대 남은 발주서에 나머지 2대
const amp = S.orders.find(o => S.lines.some(l => l.header_id === o.id && l.item_name === "파워앰프") && o.project_code === "PJ000001");
const ln = S.lines.find(l => l.header_id === amp.id);
assert.match(show("/?status=partial"), new RegExp(amp.doc_no.replace(/\//g, "\\/")));
const over = call("POST", `/flow/orders/${amp.id}/arrival`, { state: "part", line_id: ln.id, qty: 5, date: "", back: "/flow", request_id: "t1" });
assert.equal(over.status, 400);
call("POST", `/flow/orders/${amp.id}/arrival`, { state: "part", line_id: ln.id, qty: 2, date: "", back: "/flow", request_id: "t2" });
call("POST", `/flow/orders/${amp.id}/arrival`, { state: "part", line_id: ln.id, qty: 2, date: "", back: "/flow", request_id: "t2" });   // 같은 요청 다시 → 한 번만
assert.match(show("/?status=received"), new RegExp(amp.doc_no.replace(/\//g, "\\/")));

// 4) 발주서 직접 작성 · 거래처·품목 저장
const n = S.orders.length;
call("POST", "/orders", { order_date: "", project_code: "PJ000002", line_item: ["천장 스피커", ""], line_vendor: ["소리나무상사", ""], line_qty: ["10", ""], line_unit_price: ["65,000", ""] });
assert.equal(S.orders.length, n + 1);
assert.equal(S.lines.filter(l => l.header_id === S.orders.at(-1).id)[0].amount, 650000);
assert.equal(call("POST", "/orders", { line_item: [""] }).status, 400);
assert.equal(call("POST", "/vendors", { name: "소리나무상사" }).status, 400);
call("POST", "/items", { name: "스피커 스탠드", unit_price: "45,000", category: "스피커" });
assert.ok(S.items.some(i => i.name === "스피커 스탠드" && i.unit_price === 45000));
for (const p of PAGES) show(p);   // 바뀐 상태로도 화면이 다 그려지는지
console.log("바이플로우 가짜 서버 점검 통과 (화면 " + PAGES.length + "개)");
