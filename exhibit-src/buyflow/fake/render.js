// 원래 Jinja2 서식을 Nunjucks 로 그린다. Jinja 와 다르게 동작하는 곳을 여기서 한 번에 고친다
// (근거: 서식 계약서 9절 — 묶음 (a, b), 글자 자르기 s[:10], SafeString 에 in, .startswith, '{:,.0f}'.format,
//  filter 의 keyword 인자, selectattr 의 시험 인자). 필터·전역은 routes/_shared.py 와 같은 동작.
import nunjucks from "nunjucks/browser/nunjucks.js";
import TEMPLATES from "virtual:templates";

const { runtime, lib } = nunjucks;
nunjucks.installJinjaCompat();
const { SafeString } = runtime;
const str = (v) => (v instanceof SafeString ? String(v) : v);

// (a, b) 는 Jinja 에선 묶음인데 Nunjucks 는 JS 쉼표 식(마지막 값만)으로 만든다 → 배열로
const C = nunjucks.compiler.Compiler.prototype;
const group = C.compileGroup;
C.compileGroup = function (node, frame) {
  return node.children.length > 1 ? this._compileAggregate(node, frame, "[", "]") : group.call(this, node, frame);
};

// 참·거짓: 파이썬은 빈 목록·빈 사전이 거짓, JS 는 참 → {% if files %} 가 '견적서 0개'를 그린다.
// if · 인라인 if · not · and · or 의 조건을 전역 __pyTrue/__pyOr/__pyAnd 호출로 감싼다
const N = nunjucks.nodes;
const call = (fn, ...args) => new N.FunCall(args[0].lineno, args[0].colno, new N.Symbol(args[0].lineno, args[0].colno, fn), new N.NodeList(args[0].lineno, args[0].colno, args));
const pyTrue = (v) => (v instanceof SafeString ? String(v) !== "" : Array.isArray(v) ? v.length > 0 : lib.isObject(v) ? Object.keys(v).length > 0 : !!v);
for (const [name, key] of [["compileIf", "cond"], ["compileInlineIf", "cond"], ["compileNot", "target"]]) {
  const orig = C[name];
  C[name] = function (node, ...rest) {
    if (!node.__py) { node[key] = call("__pyTrue", node[key]); node.__py = true; }
    return orig.call(this, node, ...rest);
  };
}
C.compileOr = function (node, frame) { this.compile(call("__pyOr", node.left, node.right), frame); };
C.compileAnd = function (node, frame) { this.compile(call("__pyAnd", node.left, node.right), frame); };

// 파이썬 글자 메서드와 글자 자르기
const pyFormat = (fmt, ...args) => {
  let i = 0;
  return fmt.replace(/\{(\d*)(?::([^}]*))?\}/g, (_, n, spec) => fmtSpec(args[n === "" ? i++ : Number(n)], spec || ""));
};
function fmtSpec(v, spec) {
  const m = /^([+]?)(,?)(?:\.(\d+))?([fdg%]?)$/.exec(spec);
  if (!m || v == null || typeof v === "string") return v == null ? "None" : String(v);
  const [, sign, comma, prec, type] = m;
  let n = Number(v);
  let s = type === "f" || prec ? n.toFixed(Number(prec ?? 6)) : type === "d" ? String(Math.round(n)) : String(n);
  if (comma) { const [a, b] = s.split("."); s = Number(a).toLocaleString("en-US") + (b ? "." + b : ""); if (a === "-0") s = "-" + s; }
  return (sign === "+" && n >= 0 ? "+" : "") + s;
}
const STR = {
  startswith(p) { return Array.isArray(p) ? p.some(x => this.startsWith(x)) : this.startsWith(p); },
  endswith(p) { return Array.isArray(p) ? p.some(x => this.endsWith(x)) : this.endsWith(p); },
  strip() { return this.trim(); }, lstrip() { return this.trimStart(); }, rstrip() { return this.trimEnd(); },
  upper() { return this.toUpperCase(); }, lower() { return this.toLowerCase(); },
  split(sep) { return sep == null ? this.trim().split(/\s+/).filter(Boolean) : this.split(sep); },
  join(list) { return (list || []).join(this); },
  format(...a) { return pyFormat(String(this), ...a); },
  isdigit() { return /^\d+$/.test(this); },
};
const member = runtime.memberLookup;   // jinja-compat 가 이미 감싼 것
runtime.memberLookup = function (obj, val, a, b) {
  const s = str(obj);
  if (typeof s === "string") {
    if (arguments.length === 4) return s.slice(val ?? 0, a ?? undefined);   // s[:10]
    if (Object.prototype.hasOwnProperty.call(STR, val)) return STR[val].bind(s);
  }
  return member.apply(this, arguments);
};
const inOp = runtime.inOperator;
runtime.inOperator = (key, val) => (val == null ? false : inOp(str(key), str(val)));

// ── 필터 ──
const kw = (args) => (args.length && args[args.length - 1] && args[args.length - 1].__keywords ? args.pop() : {});
const attrOf = (o, a) => String(a).split(".").reduce((x, k) => (x == null ? x : x[k]), o);
const TESTS = {
  equalto: (x, v) => x === v, eq: (x, v) => x === v, "==": (x, v) => x === v, ne: (x, v) => x !== v, "!=": (x, v) => x !== v,
  in: (x, v) => (v || []).includes(x), none: (x) => x == null, defined: (x) => x !== undefined,
  truthy: (x) => !!x, falsy: (x) => !x, gt: (x, v) => x > v, lt: (x, v) => x < v,
};
const pick = (keep) => (seq, attr, test, v) => (seq || []).filter(o => {
  const x = attrOf(o, attr);
  return (test ? TESTS[test](x, v) : !!x) === keep;
});
function printf(fmt, ...a) {
  let i = 0;
  return String(fmt).replace(/%([0-9.+-]*)([sdgf%])/g, (_, flags, t) => {
    if (t === "%") return "%";
    const v = a[i++];
    if (t === "s") return v == null ? "None" : String(v);
    if (t === "g") return String(Number(Number(v).toPrecision(6)));
    const pad = /^0(\d+)$/.exec(flags);
    const prec = /\.(\d+)/.exec(flags);
    let s = t === "d" ? String(Math.trunc(Number(v))) : Number(v).toFixed(prec ? Number(prec[1]) : 6);
    return pad ? s.padStart(Number(pad[1]), "0") : s;
  });
}
const MARK_SKIP = /^(?:\s|\(주\)|\(유\)|\(사\)|\(재\)|\(합\)|㈜|㈔|주식회사|유한회사|사단법인|재단법인)+/;
const FILTERS = {
  comma: (v) => Math.round(Number(v) || 0).toLocaleString("en-US"),
  manwon: (v) => { const n = Math.round(Number(v) || 0); return Math.abs(n) < 10000 ? n.toLocaleString("en-US") : Math.floor(n / 10000).toLocaleString("en-US") + "만"; },
  date_note: (d, docNo) => {
    d = String(d || "").slice(0, 10);
    if (!d || String(docNo || "").includes(d.replace(/-/g, "/"))) return "";
    return new SafeString(`<span class="cell-sub mono">${lib.escape(d)}</span>`);
  },
  mark: (name) => { const s = String(name ?? "").replace(MARK_SKIP, ""); const c = [...s].find(ch => /[\p{L}\p{N}]/u.test(ch)); return c ? c.toUpperCase() : "·"; },
  format: (fmt, ...a) => printf(str(fmt), ...a),
  tojson: (v) => new SafeString(JSON.stringify(v ?? null).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026")),
  sum: (seq, ...a) => { const k = kw(a); const attr = k.attribute ?? a[0]; const start = k.start ?? a[1] ?? 0;
    return (seq || []).reduce((t, o) => t + (Number(attr ? attrOf(o, attr) : o) || 0), start); },
  map: (seq, ...a) => { const k = kw(a); return k.attribute ? (seq || []).map(o => attrOf(o, k.attribute)) : (seq || []).map(o => FILTERS[a[0]](o)); },
  unique: (seq, ...a) => { const k = kw(a); const seen = new Set(); return (seq || []).filter(o => { const x = k.attribute ? attrOf(o, k.attribute) : o; return seen.has(x) ? false : seen.add(x); }); },
  selectattr: pick(true),
  rejectattr: pick(false),
};

// ── 전역 ── (메뉴 주소 목록은 base.html 의 nav_item 줄에서 — 원래와 같은 방식)
const NAV_PATHS = [...new Set(TEMPLATES["base.html"].split("\n").filter(l => l.includes("{{ nav_item(")).flatMap(l => [...l.matchAll(/'(\/[^']*)'/g)].map(m => m[1])))];
const under = (p, b) => b !== "/" && (p === b || p.startsWith(b + "/"));
const CSS = Object.keys(TEMPLATES.__static.css).sort();
const JS = Object.keys(TEMPLATES.__static.core).sort();
export const ORDER_STATUS_LABEL = { awaiting: "결재대기", approved: "결재완료", ready: "발주준비", ordered: "발주완료", partial: "부분입고", received: "구매서 작성" };
const GLOBALS = {
  __pyTrue: pyTrue, __pyOr: (a, b) => (pyTrue(a) ? a : b), __pyAnd: (a, b) => (pyTrue(a) ? b : a),
  nav_active: (path, href, prefix) => {
    if (path === href) return true;
    const bases = typeof prefix === "string" ? [prefix] : (prefix || [href]);
    return bases.some(b => under(path, b) && !NAV_PATHS.some(n => n.length > b.length && under(path, n)));
  },
  can: (user, key) => !!user && (user.username === "admin" || (user.perms || []).includes(key)),
  phone_cut: (request, rows) => (/Mobi/.test(request.headers["user-agent"] || "") && request.query_params.full !== "1" ? (rows || []).slice(0, 100) : rows),
  css_files: () => CSS, js_files: () => JS, static_version: () => "demo",
  default_vat_mode: () => "exclusive",
  approval_viewer: () => () => null,   // 결재선 없음(한 번에 결재완료)
  pw_min_len: () => 8, share_path: () => "/share/demo",
  order_status_label: ORDER_STATUS_LABEL,
  order_status_pill: { awaiting: "pill-warning", approved: "pill-navy", ready: "pill-primary", ordered: "pill-info", partial: "pill-orange", received: "pill-success" },
};

const Loader = nunjucks.Loader.extend({
  getSource(name) { const src = TEMPLATES[name]; if (src == null) throw new Error("서식 없음: " + name); return { src, path: name, noCache: false }; },
});
const env = new nunjucks.Environment(new Loader(), { autoescape: true });
for (const [k, f] of Object.entries(FILTERS)) env.addFilter(k, f);
for (const [k, g] of Object.entries(GLOBALS)) env.addGlobal(k, g);

export const render = (name, ctx) => env.render(name, ctx);
export const escape = lib.escape;
