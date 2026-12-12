// 바이플로우 전시용 가짜 서버: 원래 FastAPI 라우트가 서식에 넘기던 값을 같은 모양으로 만든다.
// 근거: 원래 저장소 routes/*.py · orders.py · flow_board.py · plans.py. 전시 흐름 밖 화면은 BLOCKED 안내.
// 돌려주는 값: { html: [서식, ctx] } | { redirect: 앱 경로 } | { json } | { text } (+ status)
import { USER, seed, receive } from "./seed.js";
import { ORDER_STATUS_LABEL } from "./render.js";

const DAY = 86400000;
const ymd = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
export const day = (n) => ymd(today0() + n * DAY);
const now = () => `${day(0)} ${new Date().toTimeString().slice(0, 8)}`;
const daysBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / DAY);
export const BLOCKED = "전시관에서는 막아 둔 화면입니다";

export let S = null;
export const fresh = () => (S = seed(day));
export const load = (saved) => (S = saved?.purchases ? saved : seed(day));   // 예전 판 데이터(구매서 칸 없음)면 처음 상태로
const id = (k) => (S.seq[k] = (S.seq[k] || 0) + 1);
class Bad extends Error {}
const bad = (msg) => { throw new Bad(msg); };

// ── 발주서 계산 (orders.py list_orders · _compute_effective_status) ─────────
const linesOf = (hid) => S.lines.filter(l => l.header_id === hid).sort((a, b) => a.position - b.position);
// 입고 수량 = 검수 합격분만 (불합격·반품은 안 받은 것으로 — 원래 stock_balance 와 같은 규칙)
const inboundOf = (lid) => S.stockLines.filter(x => x.order_line_id === lid && (x.inspect_status || "pass") === "pass").reduce((a, x) => a + x.qty, 0);
const buysOf = (oid) => S.purchases.filter(p => String(p.from_order_ids || "").split(",").map(Number).includes(oid));
const vendorBy = (name) => S.vendors.find(v => v.name === name);
function effective(h, ls) {
  const ordered = ls.reduce((a, l) => a + (l.qty || 0), 0), inbound = ls.reduce((a, l) => a + inboundOf(l.id), 0);
  if (ordered > 0 && inbound >= ordered) return "received";
  if (inbound > 0) return "partial";
  if (h.sent_at) return "ordered";
  if (h.drafted) return "ready";
  if (h.status === "승인완료") return "approved";
  return "awaiting";
}
function orderRow(h) {
  const ls = linesOf(h.id);
  const total = ls.reduce((a, l) => a + l.amount, 0), vat = ls.reduce((a, l) => a + l.vat_amount, 0);
  const vendors = [...new Set(ls.map(l => l.vendor_name).filter(Boolean))];
  const fv = vendorBy(vendors[0]);
  return { ...h, line_count: ls.length, total_amount: total, vat_total: vat, grand_total: h.vat_mode === "inclusive" ? total : total + vat,
    ordered_qty: ls.reduce((a, l) => a + l.qty, 0), inbound_qty: ls.reduce((a, l) => a + inboundOf(l.id), 0),
    vendors: vendors.join(","), first_vendor: vendors[0] || "", first_item: ls[0]?.item_name || "", first_spec: ls[0]?.spec || "",
    items_concat: ls.map(l => l.item_name).join(","), has_purchase: buysOf(h.id).length ? 1 : 0, effective_status: effective(h, ls),
    first_vendor_code: fv ? "S-" + String(fv.id).padStart(4, "0") : "", first_vendor_category: fv?.category || "" };
}
const allOrders = () => S.orders.map(orderRow).sort((a, b) => b.order_date.localeCompare(a.order_date) || b.id - a.id);

function nextDocNo(date) {
  const head = `BF-${date.replace(/-/g, "/")}-`;
  const n = Math.max(0, ...S.orders.filter(o => o.doc_no.startsWith(head)).map(o => Number(o.doc_no.slice(head.length)) || 0)) + 1;
  return head + String(n).padStart(2, "0");
}
function createOrder(header, lines) {
  if (!lines.length) bad("품목 줄이 하나도 없습니다");
  const date = header.order_date || day(0);
  const p = S.projects.find(x => x.code === header.project_code);
  const h = { id: id("order"), doc_no: header.doc_no || nextDocNo(date), order_date: date, project_code: header.project_code || "", project_name: header.project_name || p?.name || "",
    manager_name: header.manager_name || USER.manager_name, due_date: header.due_date || null, location: header.location || "", issuer: header.issuer || "울림음향",
    note: header.note || "", status: "승인대기", vat_mode: header.vat_mode || "exclusive", sent_at: null, sent_to: null, sent_cc: null, created_at: now(),
    printed_at: null, printed_by: null, revision_count: 0, drafted: 0, drafted_at: null, drafted_by: null, quoted_at: null, quoted_by: null, approval_step: 0 };
  S.orders.push(h);
  putLines(h, lines);
  event(h.id, "order.created", "발주서 작성");
  note(`발주서 ${h.doc_no} 생성 · 거래처 ${[...new Set(lines.map(l => l.vendor_name).filter(Boolean))].join(", ") || "(미지정)"} · 라인 ${lines.length}건`);
  return h;
}
// 발주서·구매서 줄 하나 (금액·부가세 계산, 처음 보는 거래처는 자동 등록 — 원래 record_masters)
function mkLine(h, l, pos, seqKey) {
  const amount = Math.round(l.qty * l.unit_price);
  const vat = h.vat_mode === "inclusive" ? amount - Math.round(amount / 1.1) : Math.round(amount * 0.1);
  const it = S.items.find(x => x.name === l.item_name);
  if (l.vendor_name && !vendorBy(l.vendor_name)) S.vendors.push({ id: id("vendor"), name: l.vendor_name, business_no: "", phone: "", fax: "", email: "", contact_person: "", category: "",
    address: "", note: "발주서에서 자동 등록", payment_terms_days: null, payment_terms_label: "", created_at: day(0) });
  return { id: l.id || id(seqKey), header_id: h.id, vendor_name: l.vendor_name || "", item_name: l.item_name, model: l.model || it?.model || "", spec: l.spec || "",
    qty: l.qty, unit_price: l.unit_price, amount, vat_amount: vat, note: l.note || "", position: pos, item_id: it?.id || null, vendor_id: vendorBy(l.vendor_name)?.id || null };
}
function putLines(h, lines) {
  S.lines = S.lines.filter(l => l.header_id !== h.id);
  lines.forEach((l, pos) => S.lines.push(mkLine(h, l, pos, "line")));
}
const event = (ref_id, event_kind, summary) => S.events.push({ id: id("event"), kind: "order", ref_id, occurred_at: now(), event_kind, summary, actor: USER.name });
// 활동 로그 한 줄의 '변경 내용' — 원래 request.state.audit_detail. handle() 이 요청 끝에 로그로 남긴다
let auditNote = "";
const note = (s) => { auditNote = auditNote ? auditNote + " · " + s : s; };

// ── 화면 공통 ──────────────────────────────────────────────
const projectsLite = () => S.projects.map(p => ({ code: p.code, name: p.name }));
function formContext() {
  const details = {}, specs = {};
  for (const it of S.items) { details[it.name] = { model: it.model, spec: it.spec, unit_price: it.unit_price }; specs[it.name] = [it.model, it.spec].filter(Boolean).join(" · "); }
  return { today: day(0), projects: projectsLite(),
    suggest: { manager: ["김성진", "박하늘"], vendor: S.vendors.map(v => v.name), item: S.items.map(i => i.name), location: ["울림음향 파주 창고", "현장 직송"], warehouse: ["파주 창고"], item_specs: specs, item_details: details },
    issuers: [{ id: 1, code: "ULM", name: "울림음향", business_no: "", ceo: "", phone: "" }],
    vendor_payment_terms: Object.fromEntries(S.vendors.filter(v => v.payment_terms_label).map(v => [v.name, { days: v.payment_terms_days, label: v.payment_terms_label }])) };
}

// ── 흐름판 (flow_board.py board) ──────────────────────────
const SKIP_ITEM = /^(배송비|운송비|택배비|할인|잔금|선급|계약금)/;
function flowOrder(r) {
  const ls = linesOf(r.id);
  const lines = ls.map(l => ({ id: l.id, header_id: l.header_id, item_name: l.item_name, spec: l.spec, qty: l.qty, amount: l.amount, inbound: inboundOf(l.id) }));
  const receipt_lines = lines.filter(l => l.qty > 0 && !SKIP_ITEM.test(l.item_name)).map(l => ({ ...l, remaining: l.qty - l.inbound }));
  const evs = S.events.filter(e => e.ref_id === r.id).sort((a, b) => a.occurred_at.localeCompare(b.occurred_at));
  const arrivedEv = [...evs].reverse().find(e => e.event_kind === "arrival.confirmed");
  const received = r.effective_status === "received";
  const anyIn = lines.some(l => l.inbound > 0);
  const last = evs.length ? evs[evs.length - 1].occurred_at.slice(0, 10) : r.order_date;
  const v = vendorBy(r.first_vendor);
  const eta = r.due_date || day(daysBetween(day(0), r.order_date) + (v?.payment_terms_days ? 7 : 7));
  return { id: r.id, doc_no: r.doc_no, date: r.order_date, due: r.due_date, project: r.project_name || "(사업 없음)", vendors: r.vendors.split(",").filter(Boolean).join(", "),
    item: ls.length === 1 ? `${ls[0].item_name} × ${ls[0].qty}` : `${ls[0]?.item_name || ""} 외 ${ls.length - 1}건`,
    lines, receipt_lines, amount: r.total_amount,
    stages: [["발주", "done"], ["구매서", buysOf(r.id).length ? "done" : ""], ["입고", received || arrivedEv ? "done" : anyIn ? "partial" : ""],
      ["정산", buysOf(r.id).some(p => p.status === "정산") ? "done" : ""], ["계산서", ""]],
    received, late: !received && !!r.due_date && r.due_date < day(0), overdue: !received && !!r.due_date && r.due_date < day(0),
    arrived: arrivedEv ? arrivedEv.occurred_at.slice(0, 10) : null, checked: null, tasks: [], events: evs.map(e => ({ ...e, task_no: null, label: e.summary })),
    quiet: daysBetween(last, day(0)), eta, eta_src: r.due_date ? "납기" : "평소 걸린 날", buy_ids: buysOf(r.id).map(p => p.id) };
}
function board(show, q, days) {
  const from = day(-days);
  let os = allOrders().filter(r => r.order_date >= from).map(flowOrder);
  if (q) os = os.filter(o => [o.doc_no, o.project, o.vendors, o.item].some(x => (x || "").includes(q)));
  const soonEdge = day(7);
  const open = os.filter(o => !o.received);
  const todo = { late: open.filter(o => o.due && o.due < day(0)), soon: open.filter(o => o.due && o.due >= day(0) && o.due <= soonEdge), quiet: open.filter(o => o.quiet >= 30) };
  const todoIds = new Set([...todo.late, ...todo.soon, ...todo.quiet].map(o => o.id));
  const counts = { todo: todoIds.size, open: open.length, late: todo.late.length, all: os.length };
  const shown = show === "all" ? os : show === "open" ? open : show === "late" ? todo.late : os.filter(o => todoIds.has(o.id));
  const byProject = new Map();
  for (const o of shown) { if (!byProject.has(o.project)) byProject.set(o.project, []); byProject.get(o.project).push(o); }
  const groups = [...byProject.entries()].sort((a, b) => b[1].filter(o => o.late).length - a[1].filter(o => o.late).length || b[1][0].date.localeCompare(a[1][0].date));
  const plans = {};
  for (const [name, list] of byProject) {
    const all = os.filter(o => o.project === name), opn = all.filter(o => !o.received);
    const by = opn.sort((a, b) => (b.eta || "").localeCompare(a.eta || ""))[0] || null;
    const ms = {};
    for (const k of ["조립", "출고", "설치"]) { const m = S.milestones.find(x => x.project === name && x.kind === k); ms[k] = { planned: m?.planned || null, done: m?.done || null }; }
    plans[name] = { open: opn.length, eta: by?.eta || null, by, orders: all, tasks: [], ms };
  }
  return { groups, counts, todo, plans, milestone_kinds: ["조립", "출고", "설치"], today: day(0), receipt_token: "demo" + Date.now() };
}

// ── 발주계획 (plans.py detail · line_state · make_orders) ───────────────
const projectOrdersByName = (code, name) => {
  const ls = S.lines.filter(l => l.item_name === name && S.orders.find(o => o.id === l.header_id)?.project_code === code);
  return ls;
};
function planLine(pl) {
  const links = S.planOrder.filter(x => x.plan_id === pl.id).map(x => {
    const h = S.orders.find(o => o.id === x.order_id);
    if (!h) return null;
    const ls = linesOf(h.id).filter(l => l.item_name === x.line_key).map(l => ({ header_id: h.id, item_name: l.item_name, spec: l.spec, qty: l.qty, unit_price: l.unit_price, vendor_name: l.vendor_name, inbound: inboundOf(l.id) }));
    return { order_id: h.id, doc_no: h.doc_no, date: h.order_date, line_key: x.line_key, lines: ls, vendor: ls[0]?.vendor_name || "", arrived: ls.length > 0 && ls.every(l => l.inbound >= l.qty) };
  }).filter(Boolean);
  const linkedQty = links.reduce((a, k) => a + k.lines.reduce((b, l) => b + l.qty, 0), 0);
  const received = links.reduce((a, k) => a + k.lines.reduce((b, l) => b + l.inbound, 0), 0);
  let state = pl.status;
  if (links.length) state = pl.status === "입고" || (linkedQty > 0 && received >= linkedQty) || links.every(k => k.arrived) ? "입고" : "발주";
  const byName = projectOrdersByName(pl.project_code, pl.item_name);
  const orderedQty = byName.reduce((a, l) => a + l.qty, 0);
  const ordered = byName.length ? { qty: orderedQty, short: Math.max(0, (pl.qty || 0) - orderedQty), last: S.orders.find(o => o.id === byName[byName.length - 1].header_id)?.order_date, vendor: byName[byName.length - 1].vendor_name } : null;
  const short = links.length && linkedQty < (pl.qty || 0) ? (pl.qty || 0) - linkedQty : 0;
  // 예전에 산 곳: 같은 품명의 지난 발주를 거래처별로
  const hist = S.lines.filter(l => l.item_name === pl.item_name);
  const cands = [...new Set(hist.map(l => l.vendor_name))].map(v => {
    const vs = hist.filter(l => l.vendor_name === v);
    const lastL = vs.sort((a, b) => b.header_id - a.header_id)[0];
    return { vendor: v, count: vs.length, date: S.orders.find(o => o.id === lastL.header_id)?.order_date, price: lastL.unit_price, spec: lastL.spec };
  });
  const order_cands = links.length ? [] : byName.map(l => { const h = S.orders.find(o => o.id === l.header_id); return { order_id: h.id, doc_no: h.doc_no, order_date: h.order_date, project_code: h.project_code, item_name: l.item_name, spec: l.spec, qty: l.qty, vendor_name: l.vendor_name, score: 1 }; });
  return { ...pl, links, state, linked_qty: links.length ? linkedQty : null, short, linked: links.length > 0, received, order_cands, cands, ordered, files: [] };
}
const planLines = (code) => S.plan.filter(p => p.project_code === code).sort((a, b) => a.position - b.position).map(planLine);
function makeOrders(code) {
  const p = S.projects.find(x => x.code === code);
  const pick = planLines(code).map(l => ({ l, short: l.linked ? Math.min(l.short, l.ordered ? l.ordered.short : l.qty) : (l.ordered ? l.ordered.short : l.qty) }))
    .filter(({ l, short }) => l.status === "확정" && l.vendor_name && short > 0);
  if (!pick.length) return "만들 줄 없음 (견적 '확정' + 거래처 + 남은 수량 필요)";
  const byVendor = new Map();
  for (const x of pick) { if (!byVendor.has(x.l.vendor_name)) byVendor.set(x.l.vendor_name, []); byVendor.get(x.l.vendor_name).push(x); }
  for (const [vendor, xs] of byVendor) {
    const it = (n) => S.items.find(i => i.name === n);
    const h = createOrder({ project_code: code, project_name: p.name, manager_name: USER.manager_name, note: "발주계획에서 만듦" },
      xs.map(({ l, short }) => ({ vendor_name: vendor, item_name: l.item_name, model: it(l.item_name)?.model, spec: l.spec, qty: short, unit_price: l.quote_price || 0 })));
    xs.forEach(({ l }) => S.planOrder.push({ plan_id: l.id, order_id: h.id, line_key: l.item_name, linked_at: now(), linked_by: USER.username }));
  }
  return `발주서 ${byVendor.size}건 만듦 (결재대기): ${[...byVendor.keys()].join(", ")}`;
}

// ── 경로 ───────────────────────────────────────────────────
const routes = [];
// {id}·{cid} 는 숫자만 — 아니면 POST /orders/{id} 가 /orders/bulk-approve 를 먹는다
const on = (method, pattern, fn) => routes.push({ method, re: new RegExp("^" + pattern.replace(/\{(\w+)\}/g, (_, k) => `(?<${k}>${/id$/.test(k) ? "\\d+" : "[^/]+"})`) + "$"), fn });
const page = (tpl, ctx) => ({ html: [tpl, ctx] });
const emb = (r, path) => path + (r.embed ? (path.includes("?") ? "&" : "?") + "embed=1" : "");
const num = (v, label) => { const s = String(v ?? "").replace(/,/g, "").trim(); if (s === "") return 0; const n = Number(s); if (!isFinite(n)) bad(`${label}: 숫자가 아님 '${v}'`); return n; };

// 발주서
on("GET", "/", (r) => {
  let status = r.q.status || "all";
  status = { active: "awaiting", done: "approved" }[status] || status;
  if (!["all", "awaiting", "approved", "ready", "ordered", "partial", "received"].includes(status)) status = "all";
  const rows = allOrders();
  const counts = { all: rows.length };
  for (const k of ["awaiting", "approved", "ready", "ordered", "partial", "received"]) counts[k] = rows.filter(o => o.effective_status === k).length;
  counts.active = counts.awaiting; counts.done = counts.approved;
  const orders = status === "all" ? rows : rows.filter(o => o.effective_status === status);
  const uniq = (a) => [...new Set(a.filter(Boolean))].sort();
  return page("orders_list.html", { orders, orders_total: orders.length, status, counts,
    filter_choices: { vendors: uniq(S.lines.map(l => l.vendor_name)), projects: projectsLite().map(p => ({ project_code: p.code, project_name: p.name })), managers: uniq(S.orders.map(o => o.manager_name)), item_names: uniq(S.lines.map(l => l.item_name)) } });
});
const orderOf = (oid) => { const h = S.orders.find(o => o.id === Number(oid)); return h ? { header: h, lines: linesOf(h.id) } : null; };
on("GET", "/orders/new", (r) => page("order_form.html", { order: null, embed: r.embed, ...formContext() }));
on("GET", "/orders/{id}", (r) => {
  const order = orderOf(r.p.id);
  if (!order) return { redirect: "/" };
  const inbound_summary = {};
  let tOrd = 0, tIn = 0;
  for (const l of order.lines) { const i = inboundOf(l.id); tOrd += l.qty; tIn += i; inbound_summary[l.id] = { ordered: l.qty, inbound: i, remaining: l.qty - i, fully_received: i >= l.qty }; }
  const h = order.header, pct = tOrd ? Math.round(tIn / tOrd * 100) : 0;
  const evs = S.events.filter(e => e.ref_id === h.id).sort((a, b) => b.occurred_at.localeCompare(a.occurred_at));
  const process = { received_pct: pct, total_ordered: tOrd, total_inbound: tIn, steps: [
    { key: "quoted", label: "견적", done: !!h.quoted_at, at: h.quoted_at, manual: true },
    { key: "approved", label: "결재", done: h.status === "승인완료", at: null, manual: false },
    { key: "ordered", label: "발주", done: !!h.sent_at, at: h.sent_at, manual: false },
    { key: "received", label: "입고", done: pct >= 100, at: null, manual: false, partial: pct > 0 && pct < 100, pct },
    { key: "used", label: "출고", done: false, at: null, manual: false },
    { key: "paid", label: "정산", done: false, at: null, manual: false },
    { key: "tax", label: "계산서", done: false, at: null, manual: false, bonus: true }] };
  return page("order_detail.html", { order, embed: r.embed, inbound_summary, process, events: evs });
});
on("GET", "/orders/{id}/edit", (r) => { const order = orderOf(r.p.id); return order ? page("order_form.html", { order, embed: r.embed, ...formContext() }) : { redirect: "/" }; });
const ORDER_KEYS = ["doc_no", "order_date", "project_code", "project_name", "manager_name", "due_date", "location", "issuer", "vat_mode", "note"];
const parseOrderForm = (f) => parseDocForm(f, ORDER_KEYS, "order_date", "발주일자");
// 발주서·구매서 폼 공통 (원래 _parse_lines)
function parseDocForm(f, keys, dateKey, dateLabel) {
  const header = Object.fromEntries(keys.map(k => [k, (f.get(k) || "").trim()]));
  if (header[dateKey] && !/^\d{4}-\d{2}-\d{2}$/.test(header[dateKey])) bad(`${dateLabel} 형식 오류 '${header[dateKey]}' (YYYY-MM-DD)`);
  if (header.project_code && !header.project_name) header.project_name = S.projects.find(p => p.code === header.project_code)?.name || "";
  const col = (k) => f.getAll(k).length ? f.getAll(k) : f.getAll(k + "[]");
  const items = col("line_item");
  const lines = items.map((name, i) => ({ item_name: (name || "").trim(), vendor_name: (col("line_vendor")[i] || "").trim(), model: col("line_model")[i] || "", spec: col("line_spec")[i] || "",
    qty: num(col("line_qty")[i], "수량"), unit_price: num(col("line_unit_price")[i], "단가"), note: col("line_note")[i] || "" })).filter(l => l.item_name);
  return { header, lines };
}
on("POST", "/orders", (r) => {
  const { header, lines } = parseOrderForm(r.form);
  if (!lines.length) return { status: 400, raw: "<h1>저장 실패</h1><p>품목 줄이 하나도 없습니다. 품명을 적은 줄이 있어야 저장됩니다.</p>" };
  createOrder(header, lines);
  return { redirect: emb(r, "/") };
});
on("POST", "/orders/{id}", (r) => {
  const h = S.orders.find(o => o.id === Number(r.p.id));
  if (!h) return { redirect: "/" };
  const { header, lines } = parseOrderForm(r.form);
  if (!lines.length) return { status: 400, raw: "<h1>저장 실패</h1><p>품목 줄이 하나도 없습니다.</p>" };
  const old = linesOf(h.id);
  Object.assign(h, Object.fromEntries(Object.entries(header).filter(([k, v]) => k !== "doc_no" || v)), { revision_count: h.revision_count + 1 });
  putLines(h, lines.map(l => ({ ...l, id: old.find(o => o.item_name === l.item_name && o.spec === l.spec)?.id })));
  event(h.id, "order.updated", "발주서 수정");
  note(`발주서 ${h.doc_no} 수정 · 라인 ${lines.length}건`);
  return { redirect: emb(r, `/orders/${h.id}`) };
});
// 지우기 = '지운 전표'로 옮기기 (원래 trash.snapshot → 되살리기 가능)
const toTrash = (kind, h, lines, links = []) => {
  const vs = [...new Set(lines.map(l => l.vendor_name).filter(Boolean))].join(", ");
  S.trash.push({ id: id("trash"), kind, ref_id: h.id, doc_no: h.doc_no, summary: `${vs || "거래처 없음"} · ${lines[0]?.item_name || ""}${lines.length > 1 ? ` 외 ${lines.length - 1}건` : ""}`,
    deleted_by: USER.name, deleted_at: now(), data: { header: h, lines, links } });
  note(`${kind === "order" ? "발주서" : "구매서"} ${h.doc_no} 삭제 (지운 전표로)`);
};
on("POST", "/orders/{id}/delete", (r) => {
  const oid = Number(r.p.id), h = S.orders.find(o => o.id === oid);
  if (h) toTrash("order", h, linesOf(oid), S.planOrder.filter(x => x.order_id === oid));
  S.orders = S.orders.filter(o => o.id !== oid); S.lines = S.lines.filter(l => l.header_id !== oid); S.planOrder = S.planOrder.filter(x => x.order_id !== oid);
  return { redirect: "/" };
});
on("POST", "/orders/bulk-approve", (r) => {
  const ids = String(r.form.get("ids") || "").split(",").map(Number).filter(Boolean);
  const hs = S.orders.filter(o => ids.includes(o.id));
  if (r.form.get("undo") === "1") {
    const ch = hs.filter(h => (h.status === "승인완료" || h.approval_step > 0) && !h.sent_at);
    ch.forEach(h => { h.status = "승인대기"; h.approval_step = 0; });
    note(`발주서 ${ch.length}건 결재 되돌림`);
    return { json: { ok: true, changed: ch.length, asked: ids.length } };
  }
  const todo = hs.filter(h => h.status !== "승인완료");
  todo.forEach(h => { h.status = "승인완료"; event(h.id, "order.approved", "결재 완료"); });
  note(`발주서 ${todo.length}건 일괄 결재${todo.length ? ": " + todo.map(h => h.doc_no).join(", ") : ""}`);
  return { redirect: "/" };
});
on("POST", "/orders/{id}/status", (r) => {
  const h = S.orders.find(o => o.id === Number(r.p.id));
  if (!h) return { status: 404, text: "" };
  h.status = r.form.get("status") || h.status;
  if (h.status === "승인완료") event(h.id, "order.approved", "결재 완료");
  note(`발주서 ${h.doc_no} 상태 → ${h.status}`);
  return { status: 204, text: "" };
});
on("POST", "/orders/{id}/quoted/toggle", (r) => {
  const h = S.orders.find(o => o.id === Number(r.p.id));
  if (!h) return { status: 404, text: "" };
  h.quoted_at = h.quoted_at ? null : now(); h.quoted_by = h.quoted_at ? USER.name : null;
  note(`발주서 ${h.doc_no} 견적 ${h.quoted_at ? "✓ 표시" : "해제"}`);
  return { text: h.quoted_at ? "1" : "0" };
});
const toggleDraft = (h, v) => { h.drafted = v; h.drafted_at = v ? now() : null; h.drafted_by = v ? USER.name : null; };
on("POST", "/orders/{id}/drafted/toggle", (r) => {
  const h = S.orders.find(o => o.id === Number(r.p.id));
  if (!h) return { status: 404, json: { error: "없음" } };
  toggleDraft(h, h.drafted ? 0 : 1);
  note(`발주서 ${h.doc_no} 기안 ${h.drafted ? "✓ 표시" : "○ 해제"}`);
  const es = orderRow(h).effective_status;
  return { json: { drafted: h.drafted, effective_status: es, effective_label: ORDER_STATUS_LABEL[es] } };
});
on("POST", "/orders/bulk-drafted", (r) => {
  const ids = String(r.form.get("ids") || "").split(",").map(Number);
  S.orders.filter(o => ids.includes(o.id)).forEach(h => toggleDraft(h, r.form.get("drafted") === "1" ? 1 : 0));
  return { redirect: "/" };
});
on("POST", "/api/orders/{id}/field", (r) => {
  const h = S.orders.find(o => o.id === Number(r.p.id)), f = r.form.get("field");
  if (!h || !["due_date", "manager_name", "note"].includes(f)) return { status: 400, json: { ok: false, error: "unsupported field" } };
  h[f] = r.form.get("value") || null;
  note(`발주서 ${h.doc_no} ${{ due_date: "납기", manager_name: "담당", note: "비고" }[f]} → ${h[f] || "(비움)"}`);
  return { json: { ok: true } };
});
on("GET", "/api/last-price", (r) => {
  const hist = S.lines.filter(l => l.item_name === r.q.item && (!r.q.vendor || l.vendor_name === r.q.vendor)).sort((a, b) => b.header_id - a.header_id);
  if (!hist.length) return { json: { found: false } };
  return { json: { found: true, price: hist[0].unit_price, date: S.orders.find(o => o.id === hist[0].header_id)?.order_date, source: "order" } };
});
on("GET", "/api/price-history", (r) => ({ json: { item: r.q.item, spec: r.q.spec || "", rows: S.lines.filter(l => l.item_name === r.q.item).sort((a, b) => b.header_id - a.header_id).slice(0, 12)
  .map(l => ({ src: "발주", d: S.orders.find(o => o.id === l.header_id)?.order_date, vendor_name: l.vendor_name, unit_price: l.unit_price })) } }));
on("POST", "/api/orders/read-doc", () => ({ status: 400, json: { error: "전시관에서는 견적서 읽기를 막아 두었습니다" } }));

// 흐름판·입고
on("GET", "/flow", (r) => {
  const show = ["todo", "open", "late", "all"].includes(r.q.show) ? r.q.show : "todo";
  const days = Math.min(365, Math.max(7, Number(r.q.days) || 365));
  const qs = new URLSearchParams(r.q).toString();
  return page("flow_board.html", { show, q: r.q.q || "", days, stages: ["발주", "구매서", "입고", "정산", "계산서"], back: "/flow" + (qs ? "?" + qs : ""), ...board(show, r.q.q || "", days) });
});
on("POST", "/flow/orders/{id}/arrival", (r) => {
  const f = r.form, h = S.orders.find(o => o.id === Number(r.p.id));
  const back = String(f.get("back") || "").startsWith("/flow") ? f.get("back") : "/flow";
  if (!h) bad("발주서가 없습니다");
  const state = f.get("state"), date = f.get("date") || day(0);
  if (!["yes", "no", "undo", "part"].includes(state)) bad("알 수 없는 입고 상태");
  if (date > day(0)) bad("입고일은 오늘 이후로 지정할 수 없습니다");
  if (state === "part") {
    const rid = f.get("request_id") || "", fp = `${h.id}|${f.get("line_id")}|${f.get("qty")}|${date}`;
    if (rid && S.receipts[rid]) { if (S.receipts[rid] !== fp) bad("같은 입고 요청의 내용이 달라졌습니다. 화면을 새로 고친 뒤 다시 하세요"); return { redirect: back }; }
    const qty = num(f.get("qty"), "수량");
    if (qty <= 0) bad("수량은 0보다 커야 함");
    const ln = linesOf(h.id).find(l => l.id === Number(f.get("line_id")));
    if (!ln) bad("이 발주서의 물건 품목을 골라 주세요");
    const remaining = ln.qty - inboundOf(ln.id);
    if (qty > remaining) bad(`받을 잔량 ${remaining}보다 많은 수량입니다`);
    receive(S, id, h, ln.id, qty, date);
    if (rid) S.receipts[rid] = fp;
    note(`발주서 ${h.doc_no} ${ln.item_name} ${qty} 입고`);
  } else if (state === "yes") {
    for (const l of linesOf(h.id)) { const rem = l.qty - inboundOf(l.id); if (rem > 0) receive(S, id, h, l.id, rem, date); }
    note(`발주서 ${h.doc_no} 전량 입고`);
  } else { event(h.id, state === "no" ? "arrival.pending" : "arrival.cancelled", state === "no" ? "아직 안 옴" : "입고 확인 취소"); note(`발주서 ${h.doc_no} ${state === "no" ? "아직 안 옴" : "입고 확인 취소"}`); }
  return { redirect: back };
});
on("POST", "/flow/milestone", (r) => {
  const project = r.form.get("project");
  for (const k of ["조립", "출고", "설치"]) {
    const planned = r.form.get(`${k}_planned`) || null, done = r.form.get(`${k}_done`) || null;
    for (const v of [planned, done]) if (v && !/^\d{4}-\d{2}-\d{2}$/.test(v)) bad("날짜 형식이 맞지 않음");
    const m = S.milestones.find(x => x.project === project && x.kind === k);
    if (m) Object.assign(m, { planned, done }); else if (planned || done) S.milestones.push({ project, kind: k, planned, done });
  }
  note(`사업 일정 적음 · ${project}`);
  return { redirect: String(r.form.get("back") || "/flow") };
});

// 대시보드
on("GET", "/dashboard", () => {
  const rows = allOrders(), t = day(0);
  const open = rows.filter(o => !["received"].includes(o.effective_status));
  const dueRow = (o) => { const ls = linesOf(o.id); const rem = ls.filter(l => inboundOf(l.id) < l.qty);
    return { id: o.id, doc_no: o.doc_no, order_date: o.order_date, project_name: o.project_name, manager_name: o.manager_name, due_date: o.due_date, status: o.status,
      remaining_lines: rem.length, remaining_qty: rem.reduce((a, l) => a + l.qty - inboundOf(l.id), 0), first_item: o.first_item, days_left: o.due_date ? daysBetween(t, o.due_date) : null }; };
  const months = [];
  for (let i = 5; i >= 0; i--) { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - i); const ym = ymd(d).slice(0, 7);
    months.push({ label: `${d.getMonth() + 1}월`, ym, total: rows.filter(o => o.order_date.startsWith(ym)).reduce((a, o) => a + o.total_amount, 0), is_current: i === 0 }); }
  const vt = {};
  for (const l of S.lines) vt[l.vendor_name] = (vt[l.vendor_name] || 0) + l.amount;
  const sum = Object.values(vt).reduce((a, b) => a + b, 0) || 1;
  return page("dashboard.html", { today: t,
    overdue: open.filter(o => o.due_date && o.due_date < t).map(dueRow), upcoming: open.filter(o => o.due_date && o.due_date >= t && o.due_date <= day(14)).map(dueRow),
    no_due: open.filter(o => !o.due_date).map(dueRow), unsent: rows.filter(o => ["approved", "ready"].includes(o.effective_status)).map(dueRow),
    chart: months, chart_max: Math.max(1, ...months.map(m => m.total)), low_stock: [],
    top_vendors: Object.entries(vt).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([vendor, total]) => ({ vendor, total, share: Math.round(total / sum * 1000) / 10 })),
    turnover: [], pending_approvals: rows.filter(o => o.status === "승인대기").slice(0, 10),
    pending_inbound_purchases: allPurchases().filter(p => p.status === "입고대기"),
    upcoming_settlements: allPurchases().filter(p => p.status !== "정산" && p.pay_due && p.pay_due <= day(7)).map(p => ({ ...p, days_left: daysBetween(t, p.pay_due) })),
    missing_drafts: [], price_drifts: [],
    flow: months.map(m => ({ ym: m.ym, order_total: m.total, settle_total: 0 })), flow_max: Math.max(1, ...months.map(m => m.total)) });
});

// 사업
function projectStats(p) {
  const os = allOrders().filter(o => o.project_code === p.code);
  return { ...p, used_count: os.length, last_used: os[0]?.order_date || null, order_count: os.length, line_count: os.reduce((a, o) => a + o.line_count, 0),
    done_count: os.filter(o => o.effective_status === "received").length, spent_amount: os.reduce((a, o) => a + o.total_amount, 0), last_order_date: os[0]?.order_date || null };
}
on("GET", "/projects", () => {
  const ps = S.projects.map(projectStats), act = ps.filter(p => p.status === "진행"), withBudget = act.filter(p => p.budget);
  return page("projects_list.html", { projects: ps, today: day(0), managers: ["김성진"],
    stats: { active: act.length, total_spent: ps.reduce((a, p) => a + p.spent_amount, 0),
      avg_budget_pct: withBudget.length ? Math.round(withBudget.reduce((a, p) => a + p.spent_amount / p.budget * 100, 0) / withBudget.length) : 0,
      soon_due: act.filter(p => p.end_date && p.end_date <= day(30)).length } });
});
on("GET", "/projects/{code}", (r) => {
  const p = S.projects.find(x => x.code === r.p.code);
  if (!p) return { status: 404, html: ["error.html", { code: 404, title: "사업 없음", message: "그런 사업이 없습니다." }] };
  const pl = planLines(p.code);
  const LABEL = { 입고: "입고", 발주: "발주" };
  const rows = pl.map(l => ({ state: l.state, linked_qty: l.linked_qty, short: l.short, linked: l.linked, received: l.received, name: l.item_name, spec: l.spec, gu: l.gu, need: l.qty, unit: l.unit,
    vendor: l.vendor_name, docs: l.links.map(k => ({ id: k.order_id, doc_no: k.doc_no })), members: [], receipts: [], remaining: Math.max(0, (l.qty || 0) - l.received),
    label: LABEL[l.state] || (l.state === "재고 사용" ? "재고 사용" : l.received > 0 && l.received < (l.qty || 0) ? "부분입고" : "미정") }));
  const orders = allOrders().filter(o => o.project_code === p.code).map(o => ({ ...o, many_items: o.line_count > 1,
    receipts: S.stock.filter(sh => sh.note.includes(o.doc_no)).map(sh => { const sl = S.stockLines.find(x => x.header_id === sh.id); return { item: sl.item_name, date: sh.move_date, qty: sl.qty }; }) }));
  return page("project_view.html", { project: p, rows, orders, purchases: allPurchases().filter(x => x.project_code === p.code), done: rows.filter(x => x.state === "입고").length, going: rows.filter(x => x.state === "발주").length,
    left: rows.filter(x => !["입고", "발주", "재고 사용"].includes(x.state)).length });
});

// 발주계획
const STATUSES = ["", "미발주", "확인 필요", "견적요청", "견적받음", "결재 대기", "확정", "구두발주", "재고 사용", "발주", "입고"];
on("GET", "/plans", (r) => {
  const rows = S.projects.filter(p => S.plan.some(l => l.project_code === p.code)).map(p => {
    const ls = planLines(p.code);
    const c = (f) => ls.filter(f).length;
    return { code: p.code, name: p.name, client: p.client_name, total: ls.length, done: c(l => l.state === "입고"), arrive: c(l => l.state === "입고"), doing: c(l => l.state === "발주"),
      decide: c(l => !["발주", "입고", "재고 사용"].includes(l.state)), updated_at: ls.reduce((a, l) => (l.updated_at > a ? l.updated_at : a), ""), finished: ls.every(l => ["입고", "재고 사용"].includes(l.state)) };
  });
  const show_done = r.q.done === "1";
  return page("plans_list.html", { rows: show_done ? rows : rows.filter(x => !x.finished), projects: projectsLite(), hidden_done: rows.filter(x => x.finished).length, show_done });
});
// 남은 일 (plans.todo) — /plans/{code} 보다 먼저 등록해야 'todo' 를 사업 코드로 안 먹는다
const TODO_GROUPS = [["decide", "내가 정할 것", ["확인 필요", "결재 대기"]], ["vendor", "발주처 정할 것", ["미발주", ""]], ["order", "발주 넣을 것", ["견적받음", "확정"]],
  ["quote", "견적 기다리는 것", ["견적요청"]], ["verbal", "견적서 오면 입력할 것", ["구두발주"]], ["arrive", "입고 기다리는 것", ["발주"]]];
on("GET", "/plans/todo", () => {
  const groups = Object.fromEntries(TODO_GROUPS.map(([k]) => [k, []]));
  let done = 0;
  for (const p of [...S.projects].sort((a, b) => a.code.localeCompare(b.code))) for (const ln of planLines(p.code)) {
    let key = TODO_GROUPS.find(([, , st]) => st.includes(ln.state || ""))?.[0] || null;
    if (ln.short && key === "arrive") key = "vendor";   // 일부만 발주됨 → 나머지 발주처
    if (!key) { done++; continue; }
    groups[key].push({ ...ln, project_name: p.name, last_note: (ln.note || "").split(" / ").pop(), days: ln.updated_at ? daysBetween(ln.updated_at.slice(0, 10), day(0)) : null });
  }
  return page("plan_todo.html", { groups: TODO_GROUPS.map(([k, title]) => [k, title, groups[k]]), done });
});
on("GET", "/plans/{code}", (r) => {
  const p = S.projects.find(x => x.code === r.p.code);
  if (!p) return { status: 404, html: ["error.html", { code: 404, title: "사업 없음", message: "그런 사업이 없습니다." }] };
  return page("plan_detail.html", { project: p, lines: planLines(p.code), folder: "", folder_saved: true, files: [], photo_count: 0, projects: projectsLite(), z_folders: [],
    statuses: STATUSES, msg: r.q.msg || "", item_hints: S.items.map(i => i.name) });
});
on("POST", "/plans/{code}/orders", (r) => ({ redirect: `/plans/${r.p.code}?msg=${encodeURIComponent(makeOrders(r.p.code))}` }));
on("POST", "/plans/{code}/line", (r) => {
  const name = (r.form.get("item_name") || "").trim(), qs = String(r.form.get("qty") || "").replace(/,/g, "");
  if (!name || (qs && !isFinite(Number(qs)))) return { redirect: `/plans/${r.p.code}?add=1&msg=${encodeURIComponent("품명은 꼭, 수량은 숫자로 적어 주세요")}` };
  const it = S.items.find(i => i.name === name);
  S.plan.push({ id: id("plan"), project_code: r.p.code, item_name: name, spec: r.form.get("spec") || it?.spec || "", qty: qs ? Number(qs) : null, unit: r.form.get("unit") || it?.unit || "",
    vendor_name: "", status: r.form.get("status") || "미발주", quote_price: null, note: "", source: "직접", position: S.plan.length, created_at: day(0), updated_at: day(0), gu: "", per: null });
  return { redirect: `/plans/${r.p.code}?add=1` };
});
on("POST", "/plans/{code}/paste", (r) => {
  for (const row of String(r.form.get("text") || "").split(/\r?\n/).map(x => x.split("\t")).filter(x => (x[0] || "").trim())) {
    const [name, spec, qty, unit] = row.map(x => (x || "").trim());
    S.plan.push({ id: id("plan"), project_code: r.p.code, item_name: name, spec: spec || "", qty: qty ? Number(qty.replace(/,/g, "")) || null : null, unit: unit || "", vendor_name: "", status: "확인 필요",
      quote_price: null, note: "", source: r.form.get("source") || "직접", position: S.plan.length, created_at: day(0), updated_at: day(0), gu: "", per: null });
  }
  return { redirect: `/plans/${r.p.code}` };
});
on("POST", "/plans/{code}/copy", (r) => {
  const src = String(r.form.get("src") || "").split(" ")[0];
  const from = S.plan.filter(l => l.project_code === src);
  if (!from.length) return { redirect: `/plans/${r.p.code}?msg=${encodeURIComponent("복사할 품목이 없습니다: " + src)}` };
  from.forEach(l => S.plan.push({ ...l, id: id("plan"), project_code: r.p.code, status: "미발주", position: S.plan.length, created_at: day(0), updated_at: day(0) }));
  return { redirect: `/plans/${r.p.code}?msg=${encodeURIComponent(`${from.length}줄 복사함`)}` };
});
const EDIT = ["item_name", "spec", "qty", "unit", "vendor_name", "status", "quote_price", "note", "gu", "per"];
on("POST", "/plans/lines/{id}", (r) => {
  const l = S.plan.find(x => x.id === Number(r.p.id));
  if (!l) return { status: 404, json: { ok: false, error: "줄 없음" } };
  const keys = Object.keys(r.json || {}).filter(k => EDIT.includes(k));
  if (!keys.length) return { status: 400, json: { ok: false, error: "고칠 칸이 없습니다" } };
  note(`발주계획 ${l.project_code} '${l.item_name}' ${keys.map(k => `${k}=${r.json[k] ?? ""}`).join(", ")}`);
  for (const k of keys) {
    let v = r.json[k];
    if (k === "status" && !STATUSES.includes(v)) return { status: 400, json: { ok: false, error: "없는 상태: " + v } };
    if (["qty", "quote_price", "per"].includes(k)) v = String(v ?? "").replace(/,/g, "").trim() === "" ? null : Number(String(v).replace(/,/g, ""));
    l[k] = v;
  }
  l.updated_at = day(0);
  return { json: { ok: true } };
});
on("POST", "/plans/lines/{id}/link", (r) => { S.planOrder.push({ plan_id: Number(r.p.id), order_id: Number(r.json.order_id), line_key: r.json.item, linked_at: now(), linked_by: USER.username }); return { json: { ok: true } }; });
on("POST", "/plans/lines/{id}/unlink", (r) => { S.planOrder = S.planOrder.filter(x => !(x.plan_id === Number(r.p.id) && x.order_id === Number(r.json.order_id))); return { json: { ok: true } }; });
on("POST", "/plans/lines/{id}/delete", (r) => { S.plan = S.plan.filter(x => x.id !== Number(r.p.id)); S.planOrder = S.planOrder.filter(x => x.plan_id !== Number(r.p.id)); return { json: { ok: true } }; });

// 거래처
const vendorRow = (v) => {
  const ls = S.lines.filter(l => l.vendor_name === v.name), ym = day(0).slice(0, 7);
  const mine = S.orders.filter(o => ls.some(l => l.header_id === o.id));
  const month = mine.filter(o => o.order_date.startsWith(ym));
  return { ...v, month_count: month.length, month_amount: ls.filter(l => month.some(o => o.id === l.header_id)).reduce((a, l) => a + l.amount, 0),
    last_order_date: mine.map(o => o.order_date).sort().pop() || null, on_time_rate: mine.length ? 90 : null, fail_rate: 0, price_change_pct: 0 };
};
on("GET", "/vendors", (r) => page("vendors_list.html", { vendors: S.vendors.map(vendorRow), embed: r.embed }));
on("GET", "/vendors/new", (r) => page("vendor_form.html", { vendor: null, embed: r.embed }));
on("GET", "/vendors/{id}/edit", (r) => page("vendor_form.html", { vendor: S.vendors.find(v => v.id === Number(r.p.id)) || null, embed: r.embed }));
const VF = ["name", "business_no", "phone", "fax", "email", "contact_person", "address", "note", "category", "payment_terms_days", "payment_terms_label"];
const saveVendor = (r, v) => {
  const f = Object.fromEntries(VF.map(k => [k, (r.form.get(k) || "").trim()]));
  if (!f.name) bad("거래처 이름을 적어 주세요");
  if (S.vendors.some(x => x.name === f.name && x !== v)) return { status: 400, raw: "<p>같은 이름의 거래처가 이미 있습니다.</p>" };
  f.payment_terms_days = f.payment_terms_days ? Number(f.payment_terms_days) : null;
  if (v) Object.assign(v, f); else S.vendors.push({ id: id("vendor"), ...f, created_at: day(0) });
  note(`거래처 '${f.name}' ${v ? "수정" : "추가"}`);
  return { redirect: v ? emb(r, "/vendors") : "/vendors" };
};
on("POST", "/vendors", (r) => saveVendor(r, null));
on("POST", "/vendors/{id}", (r) => saveVendor(r, S.vendors.find(v => v.id === Number(r.p.id))));
on("POST", "/vendors/{id}/delete", (r) => {
  const v = S.vendors.find(x => x.id === Number(r.p.id));
  const n = v ? S.lines.filter(l => l.vendor_name === v.name).length : 0;
  if (n) return { status: 400, raw: `<p>이 거래처는 발주서 줄에 <b>${n}건</b> 쓰이고 있어 삭제할 수 없습니다.</p>` };
  S.vendors = S.vendors.filter(x => x !== v);
  return { redirect: "/vendors" };
});

// 품목
const itemRow = (it) => {
  const hist = S.lines.filter(l => l.item_name === it.name).sort((a, b) => b.header_id - a.header_id);
  const bal = balanceRows().find(b => b.item_name === it.name)?.balance || 0;
  const recent = hist[0]?.unit_price ?? null, prev = hist[1]?.unit_price ?? null;
  return { ...it, balance: bal, recent_price: recent, prev_price: prev, order_doc_count: new Set(hist.map(l => l.header_id)).size,
    purchase_doc_count: new Set(S.plines.filter(l => l.item_name === it.name).map(l => l.header_id)).size,
    price_delta_pct: recent && prev ? Math.round((recent - prev) / prev * 1000) / 10 : null };
};
on("GET", "/items", (r) => {
  const cat = r.q.category || null;
  const all = S.items.map(itemRow), items = cat ? all.filter(i => i.category === cat) : all;
  const cats = [...new Set(S.items.map(i => i.category))].sort();
  return page("items_list.html", { items, items_total: items.length, current_category: cat,
    categories: [{ category: null, label: "전체", n: all.length }, ...cats.map(c => ({ category: c, label: c, n: all.filter(i => i.category === c).length }))],
    stats: { total: all.length, categories: cats.length, asset_value: all.reduce((a, i) => a + i.balance * (i.unit_price || 0), 0), new_count: 0, eol_count: all.filter(i => i.status === "단종").length } });
});
const itemForm = (r, item) => page("item_form.html", { item, embed: r.embed, vendors: S.vendors, categories: [...new Set(S.items.map(i => i.category))].sort() });
on("GET", "/items/new", (r) => itemForm(r, null));
on("GET", "/items/{id}/edit", (r) => itemForm(r, S.items.find(i => i.id === Number(r.p.id)) || null));
const IF = ["name", "model", "spec", "unit", "unit_price", "note", "category", "supplier", "status"];
const saveItem = (r, it) => {
  const f = Object.fromEntries(IF.map(k => [k, (r.form.get(k) || "").trim()]));
  if (!f.name) bad("품명을 적어 주세요");
  if (S.items.some(x => x !== it && x.name === f.name && x.spec === f.spec && x.model === f.model)) return { status: 400, raw: "<p>같은 이름의 품목이 이미 있습니다.</p>" };
  f.unit_price = f.unit_price ? num(f.unit_price, "단가") : 0;
  if (it) Object.assign(it, f, { updated_at: day(0) });
  else { const i = id("item"); S.items.push({ id: i, code: "MT" + String(i).padStart(6, "0"), ...f, consumable: 0, created_at: day(0), updated_at: day(0) }); }
  note(`품목 '${f.name}' ${it ? "수정" : "추가"}`);
  return { redirect: "/items" };
};
on("POST", "/items", (r) => saveItem(r, null));
on("POST", "/items/{id}", (r) => saveItem(r, S.items.find(i => i.id === Number(r.p.id))));
on("POST", "/items/{id}/delete", (r) => { S.items = S.items.filter(i => i.id !== Number(r.p.id)); return { redirect: "/items" }; });

// 견적요청 메일 초안 (plans.rfq_groups · rfq_sent)
const RFQ_STATES = ["", "미발주", "확인 필요", "견적요청"];
on("GET", "/plans/{code}/rfq", (r) => {
  const p = S.projects.find(x => x.code === r.p.code);
  if (!p) return { redirect: "/plans" };
  const groups = new Map();
  for (const ln of planLines(p.code).filter(l => !l.linked && RFQ_STATES.includes(l.status || ""))) {
    const v = ln.vendor_name || "";
    if (!groups.has(v)) groups.set(v, { vendor: v, email: vendorBy(v)?.email || "", lines: [] });
    groups.get(v).lines.push(ln);
  }
  return page("plan_rfq.html", { project: p, company: "울림음향", groups: [...groups.values()].sort((a, b) => (a.vendor === "") - (b.vendor === "") || a.vendor.localeCompare(b.vendor)) });
});
on("POST", "/plans/{code}/rfq/sent", (r) => {
  const ids = (r.json?.ids || []).map(Number).slice(0, 200), vendor = String(r.json?.vendor || "").slice(0, 60);
  const tag = `견적요청 ${day(0).slice(5).replace("-", "/")}` + (vendor ? " " + vendor : "");
  let n = 0;
  for (const l of S.plan.filter(x => ids.includes(x.id) && RFQ_STATES.includes(x.status || ""))) { l.status = "견적요청"; l.note = l.note ? `${l.note} / ${tag}` : tag; l.updated_at = day(0); n++; }
  note(`발주계획 ${r.p.code} 견적요청 보냄 표시 ${n}줄 (${vendor})`);
  return { json: { changed: n } };
});

// ── 구매서 (purchases.py) ──────────────────────────────────
const plinesOf = (hid) => S.plines.filter(l => l.header_id === hid).sort((a, b) => a.position - b.position);
function purchaseRow(h) {
  const ls = plinesOf(h.id), total = ls.reduce((a, l) => a + l.amount, 0), vat = ls.reduce((a, l) => a + l.vat_amount, 0);
  return { ...h, line_count: ls.length, ordered_qty: ls.reduce((a, l) => a + l.qty, 0), total_amount: total, vat_total: vat, grand_total: h.vat_mode === "inclusive" ? total : total + vat,
    vendors: [...new Set(ls.map(l => l.vendor_name).filter(Boolean))].join(","), first_item: ls[0]?.item_name || "", first_spec: ls[0]?.spec || "", items_concat: ls.map(l => l.item_name).join(",") };
}
const allPurchases = () => S.purchases.map(purchaseRow).sort((a, b) => b.buy_date.localeCompare(a.buy_date) || b.id - a.id);
const PSTAT = ["입고대기", "입고", "출하", "정산"];
const purchaseOf = (pid) => { const h = S.purchases.find(p => p.id === Number(pid)); return h ? { header: h, lines: plinesOf(h.id) } : null; };
const uniqSorted = (a) => [...new Set(a.filter(Boolean))].sort();
on("GET", "/purchases", (r) => {
  const status = ["all", ...PSTAT].includes(r.q.status) ? r.q.status : "all";
  const all = allPurchases(), rows = status === "all" ? all : all.filter(p => p.status === status);
  return page("purchase_list.html", { purchases: rows, purchases_total: rows.length, status,
    counts: { all: all.length, ...Object.fromEntries(PSTAT.map(k => [k, all.filter(p => p.status === k).length])) },
    filter_choices: { vendors: uniqSorted(S.plines.map(l => l.vendor_name)), projects: projectsLite().map(p => ({ project_code: p.code, project_name: p.name })),
      managers: uniqSorted(S.purchases.map(p => p.manager_name)), item_names: uniqSorted(S.plines.map(l => l.item_name)) } });
});
on("GET", "/purchases/new", (r) => {
  const ctx = { embed: r.embed, ...formContext() };
  const ids = (r.q.from_orders || r.q.from_order || "").split(",").map(Number).filter(Boolean);
  const os = ids.map(orderOf).filter(Boolean);
  if (os.length) {
    const first = os[0].header;
    ctx.purchase = { header: { id: null, doc_no: "", buy_date: day(0), project_code: first.project_code, project_name: first.project_name, manager_name: first.manager_name, pay_due: "",
      location: first.location, issuer: first.issuer, vat_mode: first.vat_mode, note: os.length > 1 ? `발주 ${os.map(o => o.header.doc_no).join(", ")} 통합 구매` : first.note,
      from_order_ids: os.map(o => o.header.id).join(",") }, lines: os.flatMap(o => o.lines) };
  } else ctx.available_orders = allOrders();
  return page("purchase_form.html", ctx);
});
on("GET", "/purchases/pick-order", (r) => {
  const q = (r.q.q || "").trim().toLowerCase(), onlyOpen = r.q.only_open !== "0";
  let orders = allOrders();
  if (q) orders = orders.filter(o => [o.doc_no, o.vendors, o.first_item, o.project_name].join(" ").toLowerCase().includes(q));
  if (onlyOpen) orders = orders.filter(o => o.effective_status !== "received");
  return page("purchase_pick_order.html", { orders, q: r.q.q || "", only_open: onlyOpen, embed: r.embed });
});
on("GET", "/purchases/{id}", (r) => {
  const purchase = purchaseOf(r.p.id);
  if (!purchase) return { redirect: "/purchases" };
  const h = purchase.header, fromNos = buysOrders(h).map(o => o.doc_no);
  // 창고: 이 구매서로 생긴 입출고 + 원래 발주서로 받은 입고 (전시용: 흐름 화면 입고가 여기서도 보이게)
  const moves = S.stock.filter(sh => sh.source_purchase_id === h.id || (sh.move_type === "out" && sh.note.includes(`직송 구매서 ${h.doc_no}`))
    || (sh.move_type === "in" && fromNos.some(n => sh.note.startsWith(`발주 ${n} `)))).sort((a, b) => a.id - b.id);
  return page("purchase_detail.html", { purchase, embed: r.embed, moves, invoices: [], events: [] });
});
const buysOrders = (h) => String(h.from_order_ids || "").split(",").map(Number).map(i => S.orders.find(o => o.id === i)).filter(Boolean);
on("GET", "/purchases/{id}/edit", (r) => { const purchase = purchaseOf(r.p.id); return purchase ? page("purchase_form.html", { purchase, embed: r.embed, ...formContext() }) : { redirect: "/purchases" }; });
const PURCHASE_KEYS = ["doc_no", "buy_date", "project_code", "project_name", "manager_name", "pay_due", "location", "issuer", "vat_mode", "note", "from_order_ids"];
function putPlines(h, lines) {
  S.plines = S.plines.filter(l => l.header_id !== h.id);
  lines.forEach((l, pos) => S.plines.push(mkLine(h, l, pos, "pline")));
}
on("POST", "/purchases", (r) => {
  const { header, lines } = parseDocForm(r.form, PURCHASE_KEYS, "buy_date", "구매일자");
  if (!lines.length) return { status: 400, raw: "<h1>저장 실패</h1><p>품목 줄이 하나도 없습니다. 품명을 적은 줄이 있어야 저장됩니다.</p>" };
  const date = header.buy_date || day(0), head = `BF-${date.replace(/-/g, "/")}-`;
  const n = Math.max(0, ...S.purchases.filter(p => p.doc_no.startsWith(head)).map(p => Number(p.doc_no.slice(head.length)) || 0)) + 1;
  const h = { id: id("purchase"), ...header, doc_no: header.doc_no || head + String(n).padStart(2, "0"), buy_date: date, manager_name: header.manager_name || USER.manager_name,
    vat_mode: header.vat_mode || "exclusive", status: "입고대기", drafted: 0, drafted_at: null, drafted_by: null, auto_generated: 0, created_at: now() };
  S.purchases.push(h);
  putPlines(h, lines);
  note(`구매서 ${h.doc_no} 생성 · 거래처 ${[...new Set(lines.map(l => l.vendor_name).filter(Boolean))].join(", ") || "(미지정)"} · 라인 ${lines.length}건`);
  return { redirect: emb(r, "/purchases") };
});
on("POST", "/purchases/bulk-status", (r) => {
  const ids = String(r.form.get("ids") || "").split(",").map(Number), st = PSTAT.includes(r.form.get("status")) ? r.form.get("status") : "입고";
  const hs = S.purchases.filter(p => ids.includes(p.id));
  hs.forEach(p => (p.status = st));
  note(`구매서 ${hs.length}건 일괄 상태 → ${st}`);
  return { redirect: "/purchases" };
});
on("POST", "/purchases/bulk-drafted", (r) => {
  const ids = String(r.form.get("ids") || "").split(",").map(Number), v = r.form.get("drafted") !== "0" ? 1 : 0;
  const hs = S.purchases.filter(p => ids.includes(p.id));
  hs.forEach(p => toggleDraft(p, v));
  note(`구매서 ${hs.length}건 기안 일괄 ${v ? "표시" : "해제"}`);
  return { redirect: "/purchases" };
});
on("POST", "/purchases/{id}", (r) => {
  const h = S.purchases.find(p => p.id === Number(r.p.id));
  if (!h) return { redirect: "/purchases" };
  const { header, lines } = parseDocForm(r.form, PURCHASE_KEYS, "buy_date", "구매일자");
  if (!lines.length) return { status: 400, raw: "<h1>저장 실패</h1><p>품목 줄이 하나도 없습니다.</p>" };
  const old = plinesOf(h.id);
  Object.assign(h, Object.fromEntries(Object.entries(header).filter(([k, v]) => k !== "doc_no" || v)));
  putPlines(h, lines.map(l => ({ ...l, id: old.find(o => o.item_name === l.item_name && o.spec === l.spec)?.id })));
  note(`구매서 ${h.doc_no} 수정 · 라인 ${lines.length}건`);
  return { redirect: emb(r, `/purchases/${h.id}`) };
});
on("POST", "/purchases/{id}/delete", (r) => {
  const pid = Number(r.p.id), h = S.purchases.find(p => p.id === pid);
  if (h) toTrash("purchase", h, plinesOf(pid), S.payments.filter(x => x.purchase_id === pid));
  S.purchases = S.purchases.filter(p => p.id !== pid); S.plines = S.plines.filter(l => l.header_id !== pid); S.payments = S.payments.filter(x => x.purchase_id !== pid);
  return { redirect: "/purchases" };
});
on("POST", "/purchases/{id}/status", (r) => {
  const h = S.purchases.find(p => p.id === Number(r.p.id));
  if (!h) return { status: 404, text: "" };
  h.status = PSTAT.includes(r.form.get("status")) ? r.form.get("status") : "입고대기";
  note(`구매서 ${h.doc_no} 상태 → ${h.status}`);
  return { status: 204, text: "" };
});
on("POST", "/purchases/{id}/drafted/toggle", (r) => {
  const h = S.purchases.find(p => p.id === Number(r.p.id));
  if (!h) return { status: 404, text: "" };
  toggleDraft(h, h.drafted ? 0 : 1);
  note(`구매서 ${h.doc_no} 기안 ${h.drafted ? "✓ 표시" : "○ 해제"}`);
  return { json: { drafted: h.drafted } };
});
// 현장 직송: 입고 + 같은 수량 출고 → 창고 재고는 그대로 (purchases.ship_direct)
on("POST", "/purchases/{id}/direct", (r) => {
  const h = S.purchases.find(p => p.id === Number(r.p.id));
  if (!h) return { redirect: "/purchases" };
  const ls = plinesOf(h.id).map(l => ({ vendor_name: l.vendor_name, item_name: l.item_name, spec: l.spec, qty: l.qty }));
  const site = String(r.form.get("site") || "").trim() || "현장";
  createMove("in", { note: `구매서 ${h.doc_no} 입고 (현장 직송)`, source_purchase_id: h.id }, ls);
  createMove("out", { note: `${site} 직송 · 직송 구매서 ${h.doc_no}`, project_code: h.project_code, project_name: h.project_name }, ls);
  note(`구매서 ${h.doc_no} 현장 직송 처리`);
  return { redirect: `/purchases/${h.id}` };
});
on("POST", "/flow/orders/{id}/direct", (r) => {
  const h = S.orders.find(o => o.id === Number(r.p.id));
  if (!h) bad("발주서가 없습니다");
  const date = r.form.get("date") || day(0), out = [];
  for (const l of linesOf(h.id)) { const rem = l.qty - inboundOf(l.id); if (rem > 0) { receive(S, id, h, l.id, rem, date); out.push({ vendor_name: l.vendor_name, item_name: l.item_name, spec: l.spec, qty: rem }); } }
  if (out.length) createMove("out", { move_date: date, note: `${h.project_name || "현장"} 직송 · 발주 ${h.doc_no}`, project_code: h.project_code, project_name: h.project_name }, out);
  note(`발주서 ${h.doc_no} 현장 직송 도착`);
  return { redirect: String(r.form.get("back") || "/flow").startsWith("/flow") ? r.form.get("back") || "/flow" : "/flow" };
});
// 지불 기록 (finance.py) — 누계가 총액에 닿으면 상태 '정산'
const payInfo = (pid) => {
  const h = purchaseRow(S.purchases.find(p => p.id === pid)), items = S.payments.filter(x => x.purchase_id === pid).sort((a, b) => a.pay_date.localeCompare(b.pay_date));
  const paid = items.reduce((a, x) => a + x.amount, 0);
  return { total: h.grand_total, paid, balance: h.grand_total - paid, status: h.status, items };
};
const settle = (h) => { const i = payInfo(h.id); if (i.items.length && i.balance <= 0.5) h.status = "정산"; else if (h.status === "정산" && i.items.length) h.status = "입고"; };
on("GET", "/api/payments/purchase/{id}", (r) => (S.purchases.some(p => p.id === Number(r.p.id)) ? { json: payInfo(Number(r.p.id)) } : { status: 404, json: { error: "구매서 없음" } }));
on("POST", "/api/payments/purchase/{id}", (r) => {
  const h = S.purchases.find(p => p.id === Number(r.p.id));
  if (!h) return { status: 404, json: { error: "구매서 없음" } };
  const amount = num(r.form.get("amount"), "금액");
  if (amount <= 0) return { status: 400, json: { error: "금액은 0보다 커야 합니다" } };
  S.payments.push({ id: id("payment"), purchase_id: h.id, pay_date: r.form.get("pay_date") || day(0), amount, method: r.form.get("method") || "", note: r.form.get("note") || "", username: USER.name });
  settle(h);
  note(`구매서 ${h.doc_no} 지불 ${amount.toLocaleString("en-US")}원 기록`);
  return { json: { ok: true } };
});
on("DELETE", "/api/payments/{id}", (r) => {
  const x = S.payments.find(p => p.id === Number(r.p.id));
  if (!x) return { status: 404, json: { ok: false, error: "not found" } };
  S.payments = S.payments.filter(p => p !== x);
  const h = S.purchases.find(p => p.id === x.purchase_id);
  if (h) { const i = payInfo(h.id); if (h.status === "정산" && i.balance > 0.5) h.status = "입고"; }
  note(`지불 기록 삭제 id=${x.id}`);
  return { json: { ok: true } };
});

// ── 입출고·재고 (stock.py) ──────────────────────────────────
function createMove(type, header, lines) {
  const date = header.move_date || day(0), label = type === "in" ? "입고" : "출고";
  const n = S.stock.filter(x => x.move_date === date && x.move_type === type).length + 1;
  const sh = { id: id("stock"), doc_no: header.doc_no || `${label}-${date}-${n}`, move_type: type, move_date: date, warehouse: header.warehouse || "파주 창고",
    manager_name: header.manager_name || USER.manager_name, note: header.note || "", created_at: now(), source_purchase_id: header.source_purchase_id || null,
    project_code: header.project_code || "", project_name: header.project_name || "" };
  S.stock.push(sh);
  for (const l of lines) S.stockLines.push({ id: id("stockLine"), header_id: sh.id, vendor_name: l.vendor_name || "", item_name: l.item_name, spec: l.spec || "", qty: l.qty,
    order_line_id: l.order_line_id || null, inspect_status: type === "in" ? l.inspect_status || "pass" : null, note: l.note || "" });
  return sh;
}
function moveRow(sh) {
  const ls = S.stockLines.filter(x => x.header_id === sh.id);
  const ol = ls.map(x => S.lines.find(l => l.id === x.order_line_id)).find(Boolean), o = ol && S.orders.find(h => h.id === ol.header_id);
  return { ...sh, vendor_name: ls[0]?.vendor_name || "", first_item: ls[0]?.item_name || "", first_spec: ls[0]?.spec || "", line_count: ls.length, total_qty: ls.reduce((a, x) => a + x.qty, 0),
    project_code: o?.project_code || sh.project_code || "", project_name: o?.project_name || sh.project_name || "", order_id: o?.id || null, order_no: o?.doc_no || "" };
}
function balanceRows() {
  const m = new Map();
  for (const x of S.stockLines) {
    const sh = S.stock.find(h => h.id === x.header_id);
    if (!sh || !x.item_name) continue;
    const it = S.items.find(i => i.name === x.item_name);
    const b = m.get(x.item_name) || { item_id: it?.id || null, item_code: it?.code || "", item_name: x.item_name, spec: it?.spec || x.spec || "", in_qty: 0, fail_qty: 0, return_qty: 0, out_qty: 0 };
    const st = x.inspect_status || "pass";
    if (sh.move_type === "out") b.out_qty += x.qty; else b[st === "fail" ? "fail_qty" : st === "return" ? "return_qty" : "in_qty"] += x.qty;
    m.set(x.item_name, b);
  }
  return [...m.values()].map(b => ({ ...b, balance: b.in_qty - b.out_qty })).sort((a, b) => a.item_name.localeCompare(b.item_name));
}
const moveType = (v) => (v === "out" ? "out" : "in");
const stockList = (type) => page("stock_list.html", { move_type: type, moves: S.stock.filter(x => x.move_type === type).map(moveRow).sort((a, b) => b.move_date.localeCompare(a.move_date) || b.id - a.id) });
on("GET", "/stock-moves", (r) => stockList(moveType(r.q.type)));
on("GET", "/inbound", () => ({ redirect: "/stock-moves?type=in" }));
on("GET", "/outbound", () => ({ redirect: "/stock-moves?type=out" }));
function stockForm(type, q) {
  const ctx = { move_type: type, ...formContext() };
  if (type === "in" && q.from_order) {
    const o = orderOf(q.from_order);
    const ls = o ? o.lines.map(l => ({ l, got: inboundOf(l.id) })).filter(({ l, got }) => l.qty - got > 0) : [];
    if (ls.length) {
      ctx.from_order_no = o.header.doc_no;
      ctx.move = { header: { id: null, move_date: day(0), doc_no: "", warehouse: "", manager_name: o.header.manager_name, note: `발주 ${o.header.doc_no} 입고`, move_type: "in" },
        lines: ls.map(({ l, got }) => ({ vendor_name: l.vendor_name, item_name: l.item_name, spec: l.spec, qty: l.qty - got, note: "", order_line_id: l.id, ordered_qty: l.qty, inbound_qty: got })) };
    }
  } else if (type === "out" && q.item) {
    ctx.move = { header: { id: null, move_date: day(0), note: "" }, lines: [{ item_name: q.item, spec: q.spec || "", qty: "", autofocus: true }] };
  }
  return page("stock_form.html", ctx);
}
on("GET", "/stock-moves/new", (r) => stockForm(moveType(r.q.type), r.q));
on("GET", "/inbound/new", (r) => stockForm("in", r.q));
on("GET", "/outbound/new", (r) => stockForm("out", r.q));
function saveMove(r, type) {
  const f = r.form, col = (k) => f.getAll(k);
  const header = Object.fromEntries(["doc_no", "move_date", "warehouse", "manager_name", "note"].map(k => [k, (f.get(k) || "").trim()]));
  if (header.move_date && !/^\d{4}-\d{2}-\d{2}$/.test(header.move_date)) bad(`날짜 형식 오류 '${header.move_date}' (YYYY-MM-DD)`);
  const lines = col("line_item").map((name, i) => ({ item_name: (name || "").trim(), vendor_name: (col("line_vendor")[i] || "").trim(), spec: col("line_spec")[i] || "",
    qty: num(col("line_qty")[i], "수량"), note: col("line_note")[i] || "", inspect_status: col("line_inspect")[i] || "pass", order_line_id: Number(col("line_order_line_id")[i]) || null }))
    .filter(l => l.item_name);
  if (!lines.length) bad("품목 줄이 하나도 없습니다");
  if (lines.some(l => !(l.qty > 0))) bad("수량은 0보다 커야 합니다");
  const sh = createMove(type, header, lines);
  // 발주서 줄에서 온 입고는 그 발주서 진행 이력에도 (흐름 화면 입고와 같은 기록)
  for (const l of lines.filter(x => x.order_line_id)) {
    const ol = S.lines.find(x => x.id === l.order_line_id);
    if (ol) event(ol.header_id, "arrival.partial", `${ol.item_name} ${l.qty} 입고 (누계 ${inboundOf(ol.id)}/${ol.qty})`);
  }
  note(`${type === "in" ? "입고" : "출고"} ${sh.doc_no} 생성 · 품목 ${lines.length}건`);
  return { redirect: `/stock-moves?type=${type}` };
}
on("POST", "/stock-moves", (r) => saveMove(r, moveType(r.q.type)));
on("POST", "/inbound", (r) => saveMove(r, "in"));
on("POST", "/outbound", (r) => saveMove(r, "out"));
on("GET", "/stock", () => page("stock_balance.html", { balance: balanceRows() }));
on("GET", "/stock/{id}", (r) => {
  const sh = S.stock.find(x => x.id === Number(r.p.id));
  return sh ? page("stock_detail.html", { move: { header: sh, lines: S.stockLines.filter(x => x.header_id === sh.id) }, embed: r.embed }) : { redirect: "/stock" };
});
on("POST", "/stock/{id}/delete", (r) => {
  const sh = S.stock.find(x => x.id === Number(r.p.id));
  if (!sh) return { redirect: "/stock" };
  S.stock = S.stock.filter(x => x !== sh); S.stockLines = S.stockLines.filter(x => x.header_id !== sh.id);
  note(`${sh.move_type === "in" ? "입고" : "출고"} ${sh.doc_no} 삭제`);
  return { redirect: `/stock-moves?type=${sh.move_type}` };
});

// ── 수주 (sales.py) — 보기만 ────────────────────────────────
on("GET", "/sales", () => {
  const rows = S.sales.map(h => {
    const ls = S.salesLines.filter(l => l.header_id === h.id), total = ls.reduce((a, l) => a + l.amount, 0), vat = ls.reduce((a, l) => a + l.vat_amount, 0);
    return { ...h, line_count: ls.length, total_amount: total, vat_total: vat, grand_total: h.vat_mode === "inclusive" ? total : total + vat, first_item: ls[0]?.item_name || "", items_concat: ls.map(l => l.item_name).join(",") };
  }).sort((a, b) => b.sale_date.localeCompare(a.sale_date) || b.id - a.id);
  return page("sales_list.html", { rows, kpi: { count: rows.length, supply_sum: rows.reduce((a, r) => a + r.grand_total - r.vat_total, 0), grand_sum: rows.reduce((a, r) => a + r.grand_total, 0) } });
});

// ── 활동 로그 · 지운 전표 (audit.py · trash.py) ─────────────
on("GET", "/audit-log", (r) => {
  const limit = Math.min(1000, Number(r.q.limit) || 200), who = r.q.username || "";
  const rows = [...S.audit].filter(a => !who || a.username === who).sort((a, b) => b.id - a.id).slice(0, limit);
  return page("audit_log.html", { rows, filter_username: who, users: [{ username: USER.username, name: USER.name }], embed: r.embed });
});
const TRASH_LABEL = { order: "발주서", purchase: "구매서" };
on("GET", "/trash", (r) => page("trash.html", { rows: [...S.trash].sort((a, b) => b.id - a.id), label: TRASH_LABEL, msg: r.q.msg || "" }));
on("POST", "/trash/{id}/restore", (r) => {
  const t = S.trash.find(x => x.id === Number(r.p.id));
  if (!t) return { redirect: `/trash?msg=${encodeURIComponent("이미 되살렸거나 없는 전표입니다.")}` };
  const [heads, lines] = t.kind === "order" ? ["orders", "lines"] : ["purchases", "plines"];
  if (S[heads].some(h => h.doc_no === t.doc_no)) return { redirect: `/trash?msg=${encodeURIComponent(`${TRASH_LABEL[t.kind]} ${t.doc_no} 번호가 이미 쓰이고 있어 되살릴 수 없습니다.`)}` };
  S[heads].push(t.data.header); S[lines].push(...t.data.lines);
  if (t.kind === "order") S.planOrder.push(...t.data.links); else S.payments.push(...t.data.links);
  S.trash = S.trash.filter(x => x !== t);
  note(`${TRASH_LABEL[t.kind]} ${t.doc_no} 되살림`);
  return { redirect: t.kind === "order" ? `/orders/${t.data.header.id}` : `/purchases/${t.data.header.id}` };
});

// ── 입고 현황 공유 화면 (share.py) — 로그인 없는 보기 전용, 금액 없음 ──
const BEFORE = ["", "미발주", "확인 필요", "견적요청", "견적받음", "결재 대기", "확정"];
function plainState(ln) {
  const s = ln.state || "";
  if (BEFORE.includes(s)) return ["발주 전", ["", "미발주"].includes(s) ? "" : s];
  if (s === "구두발주") return ["발주함", "구두 발주, 서류 전"];
  if (s === "입고") return ["입고 완료", ""];
  if (s === "재고 사용") return ["재고로 충당", ""];
  if (s === "발주") {
    if (ln.received && ln.linked_qty) return ["일부 입고", `${ln.received.toLocaleString("en-US")}/${ln.linked_qty.toLocaleString("en-US")} 받음`];
    if (ln.short) return ["발주함", `${ln.short} 모자람, 나머지 발주 전`];
    return ["발주함", ""];
  }
  return [s, ""];
}
on("GET", "/share/{tok}", (r) => {
  const t = day(0), week = day(7), b = board("all", "", 400);
  const orders = b.groups.flatMap(g => g[1]), eta = Object.fromEntries(orders.map(o => [o.id, o]));
  const dates = orders.filter(o => !o.received && o.date >= day(-60) && o.receipt_lines.length).sort((a, b) => (a.eta || "9999").localeCompare(b.eta || "9999") || a.doc_no.localeCompare(b.doc_no))
    .map(o => ({ id: o.id, when: o.eta && o.eta < t ? "지남" : o.eta && o.eta <= week ? "7일 안" : "그 뒤", eta: o.eta, eta_src: o.due ? "납기" : "예상", project: o.project, item: o.item,
      vendor: o.vendors, doc_no: o.doc_no, date: o.date, partial: o.stages.find(s => s[0] === "입고")[1] === "partial" }));
  const projects = [];
  for (const p of S.projects) {
    const ls = planLines(p.code);
    if (!ls.length) continue;
    const count = {}, lines = [];
    for (const ln of ls) {
      const [st, more] = plainState(ln);
      count[st] = (count[st] || 0) + 1;
      const waits = ln.links.filter(k => !k.arrived && eta[k.order_id]).map(k => eta[k.order_id].eta).filter(Boolean).sort();
      lines.push({ item: ln.item_name, spec: ln.spec || "", qty: ln.qty, unit: ln.unit || "", state: st, more, eta: waits.length && !["입고 완료", "재고로 충당"].includes(st) ? waits.pop() : "" });
    }
    if (["발주 전", "발주함", "일부 입고"].some(k => count[k])) projects.push({ name: p.name, count, lines });
  }
  projects.sort((a, b) => (b.count["발주 전"] || 0) - (a.count["발주 전"] || 0) || a.name.localeCompare(b.name));
  const schedule = Object.entries(b.plans).flatMap(([name, p]) => Object.entries(p.ms).filter(([, m]) => m.planned && !m.done).map(([kind, m]) => ({ date: m.planned, kind, project: name, late: m.planned < t })))
    .sort((a, b) => a.date.localeCompare(b.date));
  return page("share.html", { v: r.q.v === "project" ? "project" : "date", tok: r.p.tok, today: t, made: now().slice(0, 16), dates, projects, schedule });
});

// 모든 화면이 부르는 보조 API
on("GET", "/api/inbox", () => {
  const rows = allOrders(), late = rows.filter(o => o.effective_status !== "received" && o.due_date && o.due_date < day(0)), wait = rows.filter(o => o.effective_status === "awaiting");
  const items = [
    ...late.map(o => ({ kind: "late", severity: "danger", label: `납기 지남 · ${o.first_vendor}`, sub: `${o.doc_no} · 납기 ${o.due_date}`, href: "/flow?show=late" })),
    ...(wait.length ? [{ kind: "approve", severity: "warning", label: `결재 대기 ${wait.length}건`, sub: "발주서 목록 결재대기 탭", href: "/?status=awaiting" }] : []),
  ];
  return { json: { items, count: items.length } };
});
on("GET", "/api/search", (r) => {
  const q = (r.q.q || "").trim();
  if (!q) return { json: { results: [] } };
  const res = [
    ...S.orders.filter(o => o.doc_no.includes(q) || o.project_name.includes(q)).slice(0, 5).map(o => ({ kind: "발주서", label: o.doc_no, sub: o.project_name, href: `/orders/${o.id}` })),
    ...S.vendors.filter(v => v.name.includes(q)).map(v => ({ kind: "거래처", label: v.name, sub: v.category, href: `/vendors/${v.id}/edit` })),
    ...S.items.filter(i => i.name.includes(q)).map(i => ({ kind: "품목", label: i.name, sub: i.spec, href: `/items/${i.id}/edit` })),
    ...S.projects.filter(p => p.name.includes(q)).map(p => ({ kind: "사업", label: p.name, sub: p.code, href: `/projects/${p.code}` })),
  ];
  return { json: { results: res.slice(0, 15) } };
});
const us = (r) => r.path.replace(/^\/api\/user-settings\//, "");
on("GET", "/api/user-settings/filter-preset/{scope}", () => ({ json: { items: [] } }));
on("POST", "/api/user-settings/filter-preset/{scope}", () => ({ json: { ok: true, id: 1 } }));
on("DELETE", "/api/user-settings/filter-preset/{scope}", () => ({ json: { ok: true } }));
on("GET", "/api/user-settings/{kind}/{scope}", (r) => ({ json: { value: S.userSettings[us(r)] ?? null } }));
on("PUT", "/api/user-settings/{kind}/{scope}", (r) => { S.userSettings[us(r)] = r.json?.value ?? null; return { json: { ok: true } }; });
on("GET", "/api/comments/order/{id}", (r) => ({ json: { items: S.comments.filter(c => c.ref === Number(r.p.id)) } }));
on("POST", "/api/comments/order/{id}", (r) => { S.comments.push({ id: id("comment"), ref: Number(r.p.id), username: USER.name, body: r.form.get("body") || "", created_at: now() }); return { json: { ok: true } }; });
on("DELETE", "/api/comments/{cid}", (r) => { S.comments = S.comments.filter(c => c.id !== Number(r.p.cid)); return { json: { ok: true } }; });
on("GET", "/api/attachments/order/{id}", () => ({ json: { items: [] } }));

const MUTATING = new Set(["POST", "PUT", "DELETE", "PATCH"]);
// 요청 하나 처리. r = { method, path, q, form, json, embed }
export function handle(r) {
  auditNote = "";
  const out = route(r);
  // 쓰기 요청은 활동 로그에 (원래 감사 미들웨어). 화면 설정 저장은 잡음이라 뺌
  if (MUTATING.has(r.method) && S && !r.path.startsWith("/api/user-settings/")) {
    S.audit.push({ id: id("audit"), created_at: now(), username: USER.username, action: `${r.method} ${r.path}`,
      status_code: out.status || (out.redirect ? 303 : 200), detail: auditNote || (out.blocked ? BLOCKED : "") });
  }
  return out;
}
function route(r) {
  for (const rt of routes) {
    if (rt.method !== r.method) continue;
    const m = rt.re.exec(r.path);
    if (!m) continue;
    try {
      return { ...rt.fn({ ...r, p: m.groups || {} }), changed: MUTATING.has(r.method) };
    } catch (e) {
      if (!(e instanceof Bad)) throw e;
      auditNote = "실패: " + e.message;
      return r.path.startsWith("/api/") ? { status: 400, json: { error: e.message } }
        : { status: 400, html: ["error.html", { code: 400, title: "입력 오류", message: e.message }] };
    }
  }
  if (r.path.startsWith("/api/")) return { status: 503, json: { error: BLOCKED } };
  return { status: 200, blocked: true, html: ["error.html", { code: "전시", title: BLOCKED, message: "이 전시는 발주계획 → 발주서 → 결재 → 입고 → 구매서 흐름과 그 둘레 화면만 열어 두었습니다. 왼쪽 메뉴에서 자물쇠가 없는 화면으로 돌아가세요." }] };
}

// 화면 안의 주소 중 가짜 서버에 없는 것은 잠근다: 누르면 '막아 둔 화면'으로 가는 대신 그 자리에서 안내만 (sw.js 의 클릭 가로채기)
const hasRoute = (method, path) => routes.some(rt => rt.method === method && rt.re.test(path));
export function lockLinks(html) {
  return html
    .replace(/<a\b([^>]*?)\shref="(\/(?!\/|static\/)[^"#]*)"([^>]*)>/g, (m, a, href, b) =>
      href.includes("${") || hasRoute("GET", href.split("?")[0]) ? m
        : `<a${a} href="${href}" data-bf-locked${/\stitle="/.test(m) ? "" : ' title="전시 범위 밖 화면"'}${b}>`)
    .replace(/<form\b([^>]*?)\saction="(\/(?!\/)[^"#]*)"([^>]*)>/g, (m, a, act, b) => {
      const method = (/\smethod="(\w+)"/i.exec(m)?.[1] || "get").toUpperCase();
      return act.includes("${") || hasRoute(method, act.split("?")[0]) ? m : `<form${a} action="${act}" data-bf-locked${b}>`;
    });
}
