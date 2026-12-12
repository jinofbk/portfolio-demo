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
export const load = (saved) => (S = saved);
const id = (k) => (S.seq[k] = (S.seq[k] || 0) + 1);
class Bad extends Error {}
const bad = (msg) => { throw new Bad(msg); };

// ── 발주서 계산 (orders.py list_orders · _compute_effective_status) ─────────
const linesOf = (hid) => S.lines.filter(l => l.header_id === hid).sort((a, b) => a.position - b.position);
const inboundOf = (lid) => S.stockLines.filter(x => x.order_line_id === lid).reduce((a, x) => a + x.qty, 0);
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
    items_concat: ls.map(l => l.item_name).join(","), has_purchase: 0, effective_status: effective(h, ls),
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
  return h;
}
function putLines(h, lines) {
  S.lines = S.lines.filter(l => l.header_id !== h.id || false);
  lines.forEach((l, pos) => {
    const amount = Math.round(l.qty * l.unit_price);
    const vat = h.vat_mode === "inclusive" ? amount - Math.round(amount / 1.1) : Math.round(amount * 0.1);
    const it = S.items.find(x => x.name === l.item_name);
    if (l.vendor_name && !vendorBy(l.vendor_name)) S.vendors.push({ id: id("vendor"), name: l.vendor_name, business_no: "", phone: "", fax: "", email: "", contact_person: "", category: "",
      address: "", note: "발주서에서 자동 등록", payment_terms_days: null, payment_terms_label: "", created_at: day(0) });
    S.lines.push({ id: l.id || id("line"), header_id: h.id, vendor_name: l.vendor_name || "", item_name: l.item_name, model: l.model || it?.model || "", spec: l.spec || "",
      qty: l.qty, unit_price: l.unit_price, amount, vat_amount: vat, note: l.note || "", position: pos, item_id: it?.id || null, vendor_id: vendorBy(l.vendor_name)?.id || null });
  });
}
const event = (ref_id, event_kind, summary) => S.events.push({ id: id("event"), kind: "order", ref_id, occurred_at: now(), event_kind, summary, actor: USER.name });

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
    stages: [["발주", "done"], ["구매서", ""], ["입고", received || arrivedEv ? "done" : anyIn ? "partial" : ""], ["정산", ""], ["계산서", ""]],
    received, late: !received && !!r.due_date && r.due_date < day(0), overdue: !received && !!r.due_date && r.due_date < day(0),
    arrived: arrivedEv ? arrivedEv.occurred_at.slice(0, 10) : null, checked: null, tasks: [], events: evs.map(e => ({ ...e, task_no: null, label: e.summary })),
    quiet: daysBetween(last, day(0)), eta, eta_src: r.due_date ? "납기" : "평소 걸린 날", buy_ids: [] };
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
function parseOrderForm(f) {
  const header = Object.fromEntries(["doc_no", "order_date", "project_code", "project_name", "manager_name", "due_date", "location", "issuer", "vat_mode", "note"].map(k => [k, (f.get(k) || "").trim()]));
  if (header.order_date && !/^\d{4}-\d{2}-\d{2}$/.test(header.order_date)) bad(`발주일자 형식 오류 '${header.order_date}' (YYYY-MM-DD)`);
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
  return { redirect: emb(r, `/orders/${h.id}`) };
});
on("POST", "/orders/{id}/delete", (r) => {
  const oid = Number(r.p.id);
  S.orders = S.orders.filter(o => o.id !== oid); S.lines = S.lines.filter(l => l.header_id !== oid); S.planOrder = S.planOrder.filter(x => x.order_id !== oid);
  return { redirect: "/" };
});
on("POST", "/orders/bulk-approve", (r) => {
  const ids = String(r.form.get("ids") || "").split(",").map(Number).filter(Boolean);
  const hs = S.orders.filter(o => ids.includes(o.id));
  if (r.form.get("undo") === "1") {
    const ch = hs.filter(h => (h.status === "승인완료" || h.approval_step > 0) && !h.sent_at);
    ch.forEach(h => { h.status = "승인대기"; h.approval_step = 0; });
    return { json: { ok: true, changed: ch.length, asked: ids.length } };
  }
  hs.forEach(h => { if (h.status !== "승인완료") { h.status = "승인완료"; event(h.id, "order.approved", "결재 완료"); } });
  return { redirect: "/" };
});
on("POST", "/orders/{id}/status", (r) => {
  const h = S.orders.find(o => o.id === Number(r.p.id));
  if (!h) return { status: 404, text: "" };
  h.status = r.form.get("status") || h.status;
  if (h.status === "승인완료") event(h.id, "order.approved", "결재 완료");
  return { status: 204, text: "" };
});
on("POST", "/orders/{id}/quoted/toggle", (r) => {
  const h = S.orders.find(o => o.id === Number(r.p.id));
  if (!h) return { status: 404, text: "" };
  h.quoted_at = h.quoted_at ? null : now(); h.quoted_by = h.quoted_at ? USER.name : null;
  return { text: h.quoted_at ? "1" : "0" };
});
const toggleDraft = (h, v) => { h.drafted = v; h.drafted_at = v ? now() : null; h.drafted_by = v ? USER.name : null; };
on("POST", "/orders/{id}/drafted/toggle", (r) => {
  const h = S.orders.find(o => o.id === Number(r.p.id));
  if (!h) return { status: 404, json: { error: "없음" } };
  toggleDraft(h, h.drafted ? 0 : 1);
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
  } else if (state === "yes") {
    for (const l of linesOf(h.id)) { const rem = l.qty - inboundOf(l.id); if (rem > 0) receive(S, id, h, l.id, rem, date); }
  } else event(h.id, state === "no" ? "arrival.pending" : "arrival.cancelled", state === "no" ? "아직 안 옴" : "입고 확인 취소");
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
    turnover: [], pending_approvals: rows.filter(o => o.status === "승인대기").slice(0, 10), pending_inbound_purchases: [], upcoming_settlements: [], missing_drafts: [], price_drifts: [],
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
  return page("project_view.html", { project: p, rows, orders, purchases: [], done: rows.filter(x => x.state === "입고").length, going: rows.filter(x => x.state === "발주").length,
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
  const bal = S.stockLines.filter(x => x.item_name === it.name).reduce((a, x) => a + x.qty, 0);
  const recent = hist[0]?.unit_price ?? null, prev = hist[1]?.unit_price ?? null;
  return { ...it, balance: bal, recent_price: recent, prev_price: prev, order_doc_count: new Set(hist.map(l => l.header_id)).size, purchase_doc_count: 0,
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
  return { redirect: "/items" };
};
on("POST", "/items", (r) => saveItem(r, null));
on("POST", "/items/{id}", (r) => saveItem(r, S.items.find(i => i.id === Number(r.p.id))));
on("POST", "/items/{id}/delete", (r) => { S.items = S.items.filter(i => i.id !== Number(r.p.id)); return { redirect: "/items" }; });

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
  for (const rt of routes) {
    if (rt.method !== r.method) continue;
    const m = rt.re.exec(r.path);
    if (!m) continue;
    try {
      return { ...rt.fn({ ...r, p: m.groups || {} }), changed: MUTATING.has(r.method) };
    } catch (e) {
      if (!(e instanceof Bad)) throw e;
      return r.path.startsWith("/api/") ? { status: 400, json: { error: e.message } }
        : { status: 400, html: ["error.html", { code: 400, title: "입력 오류", message: e.message }] };
    }
  }
  if (r.path.startsWith("/api/")) return { status: 503, json: { error: BLOCKED } };
  return { status: 200, blocked: true, html: ["error.html", { code: "전시", title: BLOCKED, message: "이 전시는 사업 → 발주계획 → 발주서 → 결재 → 입고 → 거래처·품목 흐름만 만져 볼 수 있습니다. 왼쪽 메뉴의 발주서·흐름·사업·발주계획·거래처·품목으로 돌아가세요." }] };
}
