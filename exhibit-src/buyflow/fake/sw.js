// 바이플로우 전시관용 서비스 워커: 원래 서버 자리에 앉는다.
// <scope>/app/... 요청을 가짜 서버(server.js)로 답하고, 원래 서식을 Nunjucks 로 그려 돌려준다.
// 원래 앱은 주소를 '/orders' 처럼 사이트 뿌리 기준으로 쓰므로, 내보내는 HTML·JS·CSS 의 주소에 전시물 경로를 붙인다.
// 데이터는 IndexedDB 에 저장(원래 앱이 저장 뒤 스스로 새로고침하므로) — 전시관에서 들어오거나 '처음으로'를 누르면 처음 상태.
import { handle, fresh, load, S, BLOCKED, lockLinks } from "./server.js";
import { render, escape } from "./render.js";
import { USER } from "./seed.js";

const BASE = self.registration.scope;          // …/exhibits/buyflow/
const APP = BASE + "app";
const SEG = "orders|plans|flow|projects|vendors|items|dashboard|api|inbound|purchases|share|settings|logout|reports|sales|stock-moves|stock|tasks|bom-legacy|bom|locations|issuers|users|audit-log|trash|change-password|purchase-check|month-close|settlement|payment-queue|payables|profit|quote-ref|tax-invoices|delivery-notes";
const rewrite = (t) => t
  .replace(/(["'`(])\/static\//g, `$1${BASE}static/`)
  .replace(new RegExp(`(["'\`])\\/(?=(?:${SEG})\\b|[?#]|["'\`])`, "g"), `$1${APP}/`);
// 잠근 주소(server.js lockLinks 가 data-bf-locked 를 붙인 링크·폼): 메뉴는 흐리게 + 자물쇠, 누르면 이동 대신 안내 한 줄
const LOCK = `<style>.nav-item[data-bf-locked]{opacity:.45}.nav-item[data-bf-locked]::after{content:"🔒";font-size:11px;margin-left:auto;padding-left:6px}
.nav-group:not(:has(.nav-item:not([data-bf-locked])))>summary{opacity:.55}a[data-bf-locked]{cursor:not-allowed}
.bf-lock-tip{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483000;background:#17212B;color:#fff;padding:10px 16px;border-radius:10px;font:14px/1.5 sans-serif;max-width:90vw;box-shadow:0 6px 24px rgba(0,0,0,.25)}</style>
<script>(function(){var M="전시 범위 밖 화면입니다 · 이 전시는 발주계획 → 발주서 → 결재 → 입고 → 구매서 흐름과 그 둘레 화면만 열어 두었습니다";
function tell(){var t;try{t=window.top.toast}catch(_){}t=t||window.toast;if(t)return t({msg:M,kind:"info",duration:3200});
var d=document.querySelector(".bf-lock-tip")||document.body.appendChild(Object.assign(document.createElement("div"),{className:"bf-lock-tip",role:"status"}));d.textContent=M;clearTimeout(d._t);d._t=setTimeout(function(){d.remove()},3200)}
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[data-bf-locked]");if(!a)return;e.preventDefault();e.stopImmediatePropagation();tell()},true);
document.addEventListener("submit",function(e){if(!e.target.hasAttribute("data-bf-locked"))return;e.preventDefault();e.stopImmediatePropagation();tell()},true);})();</script>`;
// 문자열 조립으로 만든 주소('/' + kind + …)는 위 치환에 안 걸리므로 페이지 안에서 한 번 더 붙인다
const SHIM =`<script>(function(){var B=${JSON.stringify(BASE)},A=${JSON.stringify(APP)};
function fix(u){return typeof u==="string"&&u.charAt(0)==="/"&&u.charAt(1)!=="/"&&u.indexOf(B)!==0&&u.indexOf(new URL(B).pathname)!==0?(u.indexOf("/static/")===0?B+u.slice(1):A+u):u}
window.__bfApp=fix;var f=window.fetch;window.fetch=function(i,o){return f.call(window,typeof i==="string"?fix(i):i,o)};
var xo=XMLHttpRequest.prototype.open;XMLHttpRequest.prototype.open=function(m,u){arguments[1]=fix(u);return xo.apply(this,arguments)};
var wo=window.open;window.open=function(u){arguments[0]=fix(u);return wo.apply(window,arguments)};})();</script>${LOCK}`;
const band = () => `<script src="${BASE}../shell.js" data-name="바이플로우" data-reset="${BASE}" data-tour="${BASE}tour.js" data-note="데이터는 모두 가짜 · 처음으로 누르면 처음 상태로"></script>`;
// 앱의 붙박이 사이드바·폰 띠·서랍을 전시관 띠 높이만큼 내린다(원래 CSS 뒤에 넣어 이기게)
const GLUE = `<style>.inbox-badge[hidden]{display:none}.shell{min-height:calc(100vh - var(--museum-band))}.side{top:var(--museum-band);height:calc(100vh - var(--museum-band))}
@media (max-width:760px),((pointer:coarse) and (max-height:500px)){.side{height:auto}.side .global-search-popup{top:calc(56px + var(--museum-band))}
.nav-panel:popover-open{top:var(--museum-band);height:calc(100dvh - var(--museum-band))}}</style>`;

// ── 저장 ──
const idb = () => new Promise((ok, no) => { const r = indexedDB.open("buyflow-demo", 1); r.onupgradeneeded = () => r.result.createObjectStore("s"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const tx = async (mode, fn) => { const db = await idb(); return new Promise((ok, no) => { const t = db.transaction("s", mode); const q = fn(t.objectStore("s")); t.oncomplete = () => ok(q && q.result); t.onerror = () => no(t.error); }); };
const save = () => tx("readwrite", (st) => st.put(S, "state"));
let ready = null;
const ensure = () => (ready ||= tx("readonly", (st) => st.get("state")).then((v) => (v ? load(v) : (fresh(), save()))).catch(() => fresh()));

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("message", (e) => {
  if (e.data?.type !== "reset") return;
  fresh();
  ready = Promise.resolve();
  e.waitUntil(save().then(() => e.ports[0]?.postMessage("ok")));
});

const plainQuery = (sp) => {
  const o = {};
  for (const [k, v] of sp) o[k] = v;
  Object.defineProperty(o, "toString", { value: () => sp.toString(), enumerable: false });
  return o;
};
async function body(req) {
  const ct = req.headers.get("content-type") || "";
  if (ct.includes("application/json")) return { form: new FormData(), json: await req.json().catch(() => ({})) };
  if (ct.includes("form")) return { form: await req.formData(), json: null };
  const t = await req.text();
  if (t.trim().startsWith("{")) { try { return { form: new FormData(), json: JSON.parse(t) }; } catch (_) {} }
  return { form: new FormData(), json: null };
}
const html = (text, status = 200) => new Response(text, { status, headers: { "content-type": "text/html; charset=utf-8" } });

async function app(req, url) {
  await ensure();
  const path = decodeURIComponent(url.pathname.slice(new URL(APP).pathname.length)) || "/";
  const q = plainQuery(url.searchParams);
  const embed = ["1", "true"].includes(q.embed);
  const { form, json } = req.method === "GET" ? { form: new FormData(), json: null } : await body(req);
  let out;
  try { out = handle({ method: req.method, path, q, form, json, embed }); }
  catch (e) { console.error(e); out = { status: 500, html: ["error.html", { code: 500, title: "전시용 서버 오류", message: String(e && e.message || e) }] }; }
  if (out.changed) await save();
  if (out.redirect) return Response.redirect(APP + out.redirect, 303);
  if (out.json !== undefined) return new Response(JSON.stringify(out.json), { status: out.status || 200, headers: { "content-type": "application/json" } });
  if (out.text !== undefined) return new Response(out.status === 204 ? null : out.text, { status: out.status || 200, headers: { "content-type": "text/plain; charset=utf-8" } });
  if (out.raw !== undefined) return html(SHIM + out.raw, out.status);
  const [tpl, ctx] = out.html;
  const request = { url: { path }, query_params: q, headers: { "user-agent": req.headers.get("user-agent") || "" }, state: { user: USER } };
  let page;
  try { page = lockLinks(render(tpl, { embed, ...ctx, request })); }
  catch (e) { console.error(e); return html(`<pre>서식 오류 (${escape(tpl)}): ${escape(String(e.message || e))}</pre>`, 500); }
  page = rewrite(page).replace(/<head>/i, `<head>${SHIM}${embed ? "" : band()}`);
  if (!embed) page = page.replace(/<\/head>/i, `${GLUE}</head>`);
  return html(page, out.status || 200);
}

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.href === APP || url.href.startsWith(APP + "/") || url.href.startsWith(APP + "?")) return e.respondWith(app(e.request, url));
  if (url.href.startsWith(BASE + "static/") && /\.(js|css)$/.test(url.pathname)) {
    e.respondWith(fetch(e.request).then(async (r) => new Response(rewrite(await r.text()), { status: r.status, headers: { "content-type": r.headers.get("content-type") || "text/plain" } })));
  }
});
export { BLOCKED };
