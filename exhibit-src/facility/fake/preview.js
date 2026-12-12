// 전시관판: 인쇄 미리보기. 원래는 서버가 인쇄용 화면을 새 창으로 그리는데, 전시관엔 서버가 없어 화면 안 창으로 그린다.
//   showSticker — KC 스티커(70×40mm): 품명·모델명·제조자·제조년월·S/N·인증번호
//   showLabels  — 설비 라벨: 네임태그(90×55mm)·관리카드(A4 반 장)·자산관리물표(88×56mm)
const CSS = `
.pv-modal { max-width: 960px; }
.pv-note { margin: 0 0 12px; font-size: 13px; color: var(--muted); }
.pv-grid { display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-start; }
.pv-more { align-self: center; color: var(--muted); font-size: 13px; }
.pv-lb { box-sizing: border-box; background: var(--surface); color: var(--ink); border: 1px dashed var(--border-2); border-radius: 6px;
         display: grid; grid-template-columns: 1fr auto; gap: 4px 10px; padding: 10px 12px; font-size: 12px; line-height: 1.45; overflow: hidden; }
.pv-lb dl { margin: 0; display: grid; grid-template-columns: auto 1fr; gap: 1px 8px; align-content: start; }
.pv-lb dt { color: var(--text-2); }
.pv-lb dd { margin: 0; font-weight: 600; }
.pv-lb .sn { font-family: ui-monospace, Consolas, monospace; font-size: 13px; font-weight: 700; color: var(--accent-strong); }
.pv-lb .kc { width: 44px; height: 44px; border: 2px solid var(--ink); border-radius: 50%; display: grid; place-items: center; font-weight: 800; font-size: 16px; }
.pv-lb .qr { width: 58px; height: 58px; border: 2px dashed var(--border-2); border-radius: 4px; display: grid; place-items: center; color: var(--muted); font-weight: 700; }
.pv-lb .pv-h { grid-column: 1 / -1; font-weight: 800; font-size: 13px; border-bottom: 1px solid var(--border-2); padding-bottom: 3px; }
.pv-lb .pv-f { grid-column: 1 / -1; color: var(--text-2); font-size: 11px; }
.pv-lb .ph { width: 120px; height: 90px; border: 1px dashed var(--border-2); display: grid; place-items: center; color: var(--muted); font-size: 11px; }
.pv-stk { width: 280px; height: 160px; }
.pv-tag { width: 270px; height: 165px; }
.pv-plate { width: 264px; height: 168px; }
.pv-card { width: 504px; min-height: 300px; font-size: 13px; }
`;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const dl = (pairs) => `<dl>${pairs.map(([k, v, cls]) => `<dt>${esc(k)}</dt><dd${cls ? ` class="${cls}"` : ""}>${esc(v || "—")}</dd>`).join("")}</dl>`;

// 창 하나 띄우기. 닫기: × · Esc · 바깥 클릭(눌렀다 뗀 자리가 4px 안일 때만)
function openPreview(title, note, items, more) {
  if (!document.getElementById("pv-css")) {
    const st = document.createElement("style"); st.id = "pv-css"; st.textContent = CSS; document.head.appendChild(st);
  }
  const bg = document.createElement("div");
  bg.className = "modal-backdrop pv-bg";
  bg.innerHTML = `<div class="modal pv-modal" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <button type="button" class="modal-close" aria-label="닫기">×</button>
      <h3>${esc(title)}</h3>
      <p class="pv-note">${esc(note)} 전시관에서는 인쇄 대신 미리보기만 보여 줍니다.</p>
      <div class="pv-grid">${items.join("")}${more > 0 ? `<span class="pv-more">외 ${more}장</span>` : ""}</div>
    </div>`;
  const close = () => { bg.remove(); document.removeEventListener("keydown", onKey, true); };
  const onKey = (e) => { if (e.key === "Escape") { e.stopPropagation(); close(); } };
  let down = null;
  bg.addEventListener("mousedown", (e) => { down = e.target === bg ? [e.clientX, e.clientY] : null; });
  bg.addEventListener("click", (e) => { if (e.target === bg && down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) <= 4) close(); });
  bg.querySelector(".modal-close").onclick = close;
  document.addEventListener("keydown", onKey, true);
  document.body.appendChild(bg);
  bg.querySelector(".modal-close").focus();
}

export function showSticker(d) {
  const SHOW = 4;
  const one = (sn) => `<div class="pv-lb pv-stk">${dl([["품명", d.품명], ["모델명", d.모델명], ["제조자", d.명의], ["제조년월", d.제조년월], ["인증번호", d.인증번호], ["S/N", sn, "sn"]])}
      <span class="kc" aria-hidden="true">KC</span></div>`;
  openPreview(`스티커 미리보기 · ${d.개체수}장`, `${d.범위} · ${d.가로mm}×${d.세로mm}mm. 한 장에 번호 하나씩, 이 번호가 그대로 제품에 붙습니다.`,
    d.시리얼들.slice(0, SHOW).map(one), d.시리얼들.length - SHOW);
}

const KIND = { tag: ["네임태그", 10, 6], card: ["관리카드", 2, 2], plate: ["자산관리물표", 8, 6] };   // [이름, 한 장에 몇 개, 미리보기 개수]
export function showLabels(d) {
  const [이름, per, SHOW] = KIND[d.type] || KIND.tag;
  const has = (k) => d.fields.includes(k);
  const exp = (r) => (r.상시유효 ? "상시" : r.만료일);
  const resp = (r) => `${d.resp1 || r.관리책임_정 || ""} ${d.resp2 || r.관리책임_부 || ""}`.trim();
  const qr = has("qr") ? `<span class="qr" title="${esc(d.base)}">QR</span>` : "";
  const pick = (r, keys) => keys.filter(([k]) => has(k)).map(([, label, v]) => [label, v(r)]);
  const BASIC = [["mgmt", "관리번호", (r) => r.관리번호], ["name", "설비명", (r) => r.대상명], ["model", "모델·규격", (r) => r.모델_규격],
    ["serial", "식별번호", (r) => r.식별번호], ["corp", "법인", (r) => r.법인], ["exp", "교정만료일", exp]];
  const CARD = [["lab", "교정기관", (r) => r.발급_교정기관], ["cert", "성적서번호", (r) => r.증빙_성적서번호], ["year", "구입년도", (r) => r.구입년도]];
  const one = {
    tag: (r) => `<div class="pv-lb pv-tag">${dl(pick(r, BASIC))}${qr}${has("resp") ? `<span class="pv-f">관리책임 ${esc(resp(r))}</span>` : ""}</div>`,
    card: (r) => `<div class="pv-lb pv-card"><span class="pv-h">설비 관리카드 · ${esc(r.관리번호)}</span>${dl(pick(r, [...BASIC, ...CARD]))}
        <span style="display:grid;gap:8px;justify-items:center"><span class="ph">사진 자리</span>${qr}</span>${has("resp") ? `<span class="pv-f">관리책임 ${esc(resp(r))}</span>` : ""}</div>`,
    // 물표는 기존 대장 양식 그대로 — 고를 수 있는 건 관리책임 줄뿐
    plate: (r) => `<div class="pv-lb pv-plate"><span class="pv-h">자산관리물표</span>${dl([["관리번호", r.관리번호], ["자산명", r.대상명], ["모델", r.모델_규격], ["구입년도", r.구입년도],
        ...(has("resp") ? [["관리책임", resp(r)]] : [])])}</div>`,
  }[d.type] || (() => "");
  openPreview(`${이름} 미리보기 · ${d.rows.length}개 · A4 ${Math.ceil(d.rows.length / per)}장`,
    `한 장에 ${per}개씩 찍힙니다.${has("qr") ? ` QR 은 자리만 표시합니다(찍으면 ${d.base} 의 설비 상세로).` : ""}`,
    d.rows.slice(0, SHOW).map(one), d.rows.length - SHOW);
}
