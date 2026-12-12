import React, { useState, useEffect, useCallback, useRef } from "react";
import { api, errText, loadFail } from "../lib/api.js";
import { 법인목록 } from "../lib/consts.js";
import { dot, mm, monthsAhead, thisMonth } from "../lib/format.js";
import { useTopOnOpen } from "../lib/hooks.js";

// ──────────────────────────────────────────────────────────
// 라벨 인쇄 모달 — 대상 설비 선택 + 인쇄 항목 선택
// ──────────────────────────────────────────────────────────

export function LabelModal({ onClose, showToast, initCorp, initIds }) {
  const [type, setType] = useState("tag");          // tag | card
  const [corp, setCorp] = useState(initCorp || "");
  const [sub, setSub] = useState("");
  const [q, setQ] = useState("");
  const [list, setList] = useState([]);
  const [sel, setSel] = useState(() => new Set());  // 선택된 설비 id
  const 첫로드 = useRef(true);
  const [opts, setOpts] = useState(null);           // 인쇄 항목 메타
  const [fields, setFields] = useState(() => new Set());
  // 관리책임 — 설비마다 저장하지 않고 인쇄할 때 입력(대개 전사 동일). 마지막 값 기억
  const [resp1, setResp1] = useState(() => localStorage.getItem("설비_resp1") || "");
  const [resp2, setResp2] = useState(() => localStorage.getItem("설비_resp2") || "");
  // QR이 가리킬 접속 주소 — PC에서 localhost 로 열고 인쇄하면 폰에서 안 열리므로 명시 선택
  const [base, setBase] = useState(() => localStorage.getItem("설비_qr_base") || "");
  const [baseWarn, setBaseWarn] = useState("");

  useEffect(() => {
    api("/labels/options").then(o => {
      setOpts(o);
      const saved = localStorage.getItem("설비_qr_base");
      const cands = o.base_candidates || [];
      const hostOf = u => u.replace(/^\w+:\/\//, "").split(/[:/]/)[0];
      if (!saved && cands.length) setBase(cands[0].url);
      // 저장된 주소가 지금 PC 주소와 다르면 그대로 구운 QR 은 안 열린다(11/04 옛 .18 로 121장)
      else if (saved && cands.length && !cands.some(c => hostOf(c.url) === hostOf(saved))) {
        const now = (cands.find(c => c.url.startsWith("http://")) || cands[0]).url;
        setBase(now);
        setBaseWarn(`저장돼 있던 ${saved} 는 지금 서버 주소와 달라 ${now} 로 바꿨습니다`);
      }
    }).catch(loadFail("라벨 옵션"));
  }, []);

  // 유형별 인쇄 항목 — 저장된 선택이 있으면 복원, 없으면 기본값
  useEffect(() => {
    if (!opts) return;
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem("설비_label_fields") || "null"); } catch (e) {}
    const dft = type === "tag" ? opts.default_tag
              : type === "plate" ? (opts.default_plate || ["resp"])
              : opts.default_card;
    const base = (saved && saved[type]) || dft;
    setFields(new Set(base));
  }, [type, opts]);

  // 대상 설비 (라벨 대상 = 검사·생산설비. 설비사용계약은 실물이 없어 제외)
  useEffect(() => {
    const p = new URLSearchParams({ limit: "500", sort: "관리번호", order: "asc" });
    if (corp) p.set("법인", corp);
    if (sub) p.set("소분류", sub);
    if (q) p.set("q", q);
    api(`/equipments?${p}`).then(d => {
      const rows = (d.items || []).filter(e => ["검사설비", "생산설비"].includes(e.소분류 || ""));
      setList(rows);
      // 목록에서 골라 놓고 들어온 경우(선택 라벨 인쇄)는 그 선택을 살린다.
      // 단 처음 한 번만 — 그 뒤에 필터를 바꾸면 평소대로 '보이는 것 전체 선택'.
      if (첫로드.current && initIds && initIds.length) {
        const 있는것 = new Set(rows.map(e => e.id));
        setSel(new Set(initIds.filter(id => 있는것.has(id))));
      } else {
        setSel(new Set(rows.map(e => e.id)));   // 기본 전체 선택
      }
      첫로드.current = false;
    }).catch(e => { setList([]); loadFail("설비 목록")(e); });
  }, [corp, sub, q]);

  const toggle = (id) => setSel(s => {
    const n = new Set(s);
    if (n.has(id)) n.delete(id); else n.add(id);
    return n;
  });
  const toggleField = (k) => setFields(s => {
    const n = new Set(s);
    if (n.has(k)) n.delete(k); else n.add(k);
    return n;
  });

  const PLATE_FIELDS = ["resp"];   // 물표는 양식 고정 — 관리책임 표기만 선택
  const visibleFields = ((opts && opts.fields) || []).filter(f =>
    type === "plate" ? PLATE_FIELDS.includes(f.key) : (f.scope === "both" || f.scope === type));
  const perPage = type === "tag" ? 10 : type === "plate" ? 8 : 2;
  const pages = Math.ceil(sel.size / perPage);

  const open = async () => {
    if (sel.size === 0) { showToast("설비를 하나 이상 선택하세요"); return; }
    try {
      const saved = JSON.parse(localStorage.getItem("설비_label_fields") || "{}");
      saved[type] = [...fields];
      localStorage.setItem("설비_label_fields", JSON.stringify(saved));
    } catch (e) {}
    const p = new URLSearchParams({ type, ids: [...sel].join(","), fields: [...fields].join(",") });
    // 창은 클릭 직후(동기)에 열어 둔다 — await 뒤에 열면 팝업 차단에 걸릴 수 있다
    const win = window.open("", "_blank");
    if (fields.has("qr")) {
      if (base && /localhost|127\.0\.0\.1/.test(base)
          && !confirm("QR 주소가 localhost 입니다. 폰에서는 열리지 않습니다. 그대로 진행할까요?")) { win.close(); return; }
      if (base) localStorage.setItem("설비_qr_base", base);
      // QR 에 찍는 주소를 서버 설정에 기록(관리자만). 조회 계정이면 기록 없이 인쇄만
      try {
        const r = await api("/labels/qr-base", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ base: base || null, 매수: sel.size }),
        });
        p.set("base", r.qr_base);
      } catch (e) {
        showToast("QR 주소 기록 안 됨: " + errText(e));
        if (base) p.set("base", base);
      }
    }
    if (fields.has("resp")) {
      if (resp1) { p.set("resp1", resp1); localStorage.setItem("설비_resp1", resp1); }
      if (resp2) { p.set("resp2", resp2); localStorage.setItem("설비_resp2", resp2); }
    }
    win.location = `/labels?${p}`;
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal label-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <h3>라벨 인쇄</h3>
          <button className="modal-x" onClick={onClose}>✕</button>
        </div>

        <div className="lm-type">
          <button className={type === "tag" ? "active" : ""} onClick={() => setType("tag")}>
            네임태그<span className="sub">90×55mm · 10개/장</span>
          </button>
          <button className={type === "card" ? "active" : ""} onClick={() => setType("card")}>
            관리카드<span className="sub">A4 2개/장 · 사진·제원</span>
          </button>
          <button className={type === "plate" ? "active" : ""} onClick={() => setType("plate")}>
            자산관리물표<span className="sub">88×56mm · 8개/장 · 기존 대장 양식</span>
          </button>
        </div>

        <div className="lm-body">
          <div className="lm-left">
            <div className="lm-filter">
              <select value={corp} onChange={e => setCorp(e.target.value)}>
                <option value="">법인 전체</option>
                {법인목록.map(v => <option key={v}>{v}</option>)}
              </select>
              <select value={sub} onChange={e => setSub(e.target.value)}>
                <option value="">구분 전체</option>
                <option>검사설비</option>
                <option>생산설비</option>
              </select>
              <input placeholder="관리번호·설비명 검색" value={q}
                     onChange={e => setQ(e.target.value)} />
            </div>
            <div className="lm-selbar">
              <span><b>{sel.size}</b> / {list.length}개 선택</span>
              <button onClick={() => setSel(new Set(list.map(e => e.id)))}>전체</button>
              <button onClick={() => setSel(new Set())}>해제</button>
            </div>
            <div className="lm-list">
              {list.length === 0 ? (
                <div className="empty" style={{ padding: 20 }}>대상 없음</div>
              ) : list.map(e => (
                <label key={e.id} className={"lm-item" + (sel.has(e.id) ? " on" : "")}>
                  <input type="checkbox" checked={sel.has(e.id)} onChange={() => toggle(e.id)} />
                  <span className="mgmt">{e.관리번호}</span>
                  <span className="nm">{e.대상명}</span>
                  <span className="sm">{e.법인}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="lm-right">
            <h4>인쇄 항목</h4>
            {visibleFields.map(f => (
              <label key={f.key} className="lm-field">
                <input type="checkbox" checked={fields.has(f.key)}
                       onChange={() => toggleField(f.key)} />
                {f.label}
              </label>
            ))}
            {fields.has("qr") && (
              <div className="lm-resp">
                <label>QR 접속 주소</label>
                {((opts && opts.base_candidates) || []).map(c => (
                  <label key={c.url} className="lm-base">
                    <input type="radio" name="qrbase" checked={base === c.url}
                           onChange={() => setBase(c.url)} />
                    <span><b>{c.label}</b> {c.url}<br /><span className="lm-sub">{c.note}</span></span>
                  </label>
                ))}
                <input value={base} onChange={e => setBase(e.target.value)}
                       placeholder="직접 입력" />
                {baseWarn && <span className="sr-warn">{baseWarn}</span>}
                <span className="lm-sub">
                  코팅하면 못 고치니 확인 필수. localhost·127.0.0.1 은 폰에서 안 열림.
                </span>
              </div>
            )}
            {fields.has("resp") && (
              <div className="lm-resp">
                <label>관리 부서</label>
                <input value={resp1} placeholder="부서 (예: 경영지원팀)"
                       onChange={e => setResp1(e.target.value)} />
                <label>관리 담당자</label>
                <input value={resp2} placeholder="담당자 (예: 박하늘 과장)"
                       onChange={e => setResp2(e.target.value)} />
                <span className="lm-sub">비워두면 설비에 저장된 값이 쓰임</span>
              </div>
            )}
            <p className="lm-hint">
              코팅해서 오래 쓸 거면 <b>교정만료일</b>을 빼는 게 좋음 — 재교정할 때마다
              다시 만들 필요가 없고, 교정 상태는 QR 스캔으로 확인됨.
            </p>
          </div>
        </div>

        <div className="modal-actions">
          <span className="lm-count">
            선택 {sel.size}개 · 항목 {fields.size}개 · <b>A4 {pages || 0}장</b>
          </span>
          <button className="btn" onClick={onClose}>닫기</button>
          <button className="btn primary" onClick={open}>인쇄 화면 열기</button>
        </div>
      </div>
    </div>
  );
}

export function LabelEditModal({ spec, onClose, onSaved, showToast }) {
  const topRef = useTopOnOpen(spec.id);
  const [data, setData] = useState(null);
  const [sel, setSel] = useState(0);
  const [draft, setDraft] = useState({});     // idx -> 바꾼 항목만
  const [n, setN] = useState(0);              // 미리보기 다시 그리기
  const [busy, setBusy] = useState(false);
  const [그림, set그림] = useState(null);      // 지금 그려진 미리보기 (blob 주소)
  const boxRef = useRef(null);
  const drag = useRef(null);
  const 타이머 = useRef(null);

  const load = useCallback(() => {
    api(`/serials/labels/${spec.id}/ezpx`)
      .then(d => { setData(d); setDraft({}); })
      .catch(e => showToast(errText(e)));
  }, [spec.id]);
  useEffect(() => { load(); }, [load]);

  // 값이 바뀌면 서버에 그려달라고 한다. 파일은 안 바뀌므로 마음껏 시도할 수 있다.
  // 끄는 동안 매번 부르면 요청이 쏟아지므로, 잠잠해진 뒤에만 보낸다(디바운스).
  useEffect(() => {
    const 보내기 = () => {
      const 목록 = Object.entries(draft).map(([idx, v]) => ({ idx: Number(idx), ...v }));
      // 화면에 그려질 실제 폭을 재서 보낸다. 그래야 라벨이 작아도 흐려지지 않는다.
      // devicePixelRatio 는 고해상도 화면 보정 (같은 1px 이 물리적으로 2px 인 경우).
      const 폭 = Math.round((boxRef.current?.clientWidth || 700)
                            * (window.devicePixelRatio || 1));
      api(`/serials/labels/${spec.id}/preview`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ objects: 목록, 폭px: Math.min(폭, 2400) }), as: "blob",
      })
        .then(b => set그림(옛것 => {
          if (옛것) URL.revokeObjectURL(옛것);   // 안 지우면 메모리가 계속 쌓인다
          return URL.createObjectURL(b);
        }))
        .catch(() => {});          // 편집 중 오류는 조용히 넘긴다(다음 입력에서 다시 시도)
    };
    clearTimeout(타이머.current);
    타이머.current = setTimeout(보내기, 250);
    return () => clearTimeout(타이머.current);
  }, [spec.id, draft, n]);

  // 창을 닫을 때 마지막 그림도 반납
  useEffect(() => () => { if (그림) URL.revokeObjectURL(그림); }, []);

  if (!data) return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal le-modal" onClick={e => e.stopPropagation()}>
        <div className="loading">서식 읽는 중…</div>
      </div>
    </div>
  );

  // 화면에 보이는 값 = 원래 값 위에 아직 저장 안 한 변경을 얹은 것
  const 값 = (o) => ({ ...o, ...(draft[o.idx] || {}) });
  const objs = data.objects.map(값);
  const cur = objs.find(o => o.idx === sel) || objs[0];
  const 바뀜 = Object.keys(draft).length > 0;

  const set = (idx, k, v) => setDraft(d => ({ ...d, [idx]: { ...(d[idx] || {}), [k]: v } }));

  // ── 끌어 옮기기 ─────────────────────────────────────
  const W = dot(data.라벨.가로mm || 70);      // 라벨 전체 폭 (dot)
  const H = dot(data.라벨.세로mm || 40);
  const 비율 = () => {                        // 화면 px 하나가 몇 dot 인가
    const el = boxRef.current;
    return el ? W / el.clientWidth : 1;
  };
  const onDown = (e, o, mode) => {
    e.preventDefault(); e.stopPropagation();
    setSel(o.idx);
    drag.current = { idx: o.idx, mode, px: e.clientX, py: e.clientY,
                     x: o.x, y: o.y, w: o.w, h: o.h, k: 비율(),
                     // KC 마크 같은 그림은 규정된 도형이라 비율이 바뀌면 안 된다
                     비율고정: o.이미지 ? o.w / o.h : null };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e) => {
    const d = drag.current;
    if (!d) return;
    let dx = (e.clientX - d.px) * d.k, dy = (e.clientY - d.py) * d.k;
    // Shift 를 누르고 끌면 더 많이 움직인 쪽으로만 간다 — 가로줄·세로줄 맞출 때 쓴다
    if (e.shiftKey) {
      if (Math.abs(dx) >= Math.abs(dy)) dy = 0; else dx = 0;
    }
    if (d.mode === "move") {
      setDraft(s => ({ ...s, [d.idx]: { ...(s[d.idx] || {}),
        x: Math.max(0, Math.round((d.x + dx) * 100) / 100),
        y: Math.max(0, Math.round((d.y + dy) * 100) / 100) } }));
    } else {
      let w = Math.max(10, d.w + dx);
      let h = Math.max(10, d.h + dy);
      if (d.비율고정) {
        // 가로·세로 중 더 많이 끈 쪽을 따라가고 나머지는 비율로 맞춘다
        if (Math.abs(dx) >= Math.abs(dy)) h = w / d.비율고정;
        else w = h * d.비율고정;
      }
      setDraft(s => ({ ...s, [d.idx]: { ...(s[d.idx] || {}),
        w: Math.round(w * 100) / 100,
        h: Math.round(h * 100) / 100 } }));
    }
  };
  const onUp = () => { drag.current = null; };

  const save = async () => {
    const 목록 = Object.entries(draft).map(([idx, v]) => ({ idx: Number(idx), ...v }));
    if (!목록.length) { showToast("바뀐 내용이 없습니다"); return; }
    setBusy(true);
    try {
      const r = await api(`/serials/labels/${spec.id}/ezpx`, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ objects: 목록 }),
      });
      setData(d => ({ ...d, objects: r.objects, 경고: r.경고 }));
      setDraft({});
      setN(v => v + 1);
      showToast(`저장됨 — 객체 ${r.고친객체.join(", ")}번` +
                (r.경고?.length ? ` · ${r.경고[0]}` : ""));
      onSaved && onSaved();
    } catch (e) { showToast(errText(e)); } finally { setBusy(false); }
  };

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal le-modal" ref={topRef} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>서식 그리기 — {spec.모델명}</h2>
        <div className="id-line">
          {data.라벨.가로mm}×{data.라벨.세로mm}mm · 객체 {data.objects.length}개
          <span className="muted"> · {(data.파일 || "").split("\\").pop()}</span>
        </div>
        {!!(data.경고 || []).length && (
          <div className="le-warn">{data.경고.join(" / ")}</div>
        )}

        <div className="le-body">
          {/* 왼쪽 — 라벨 위에서 끌어 옮기기 */}
          <div className="le-canvas">
            <div className="le-paper" ref={boxRef}
                 onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={onUp}
                 style={{ aspectRatio: `${W} / ${H}` }}>
              {그림
                ? <img src={그림} alt="서식" draggable={false} />
                : <div className="le-wait">그리는 중…</div>}
              {objs.map(o => (
                <div key={o.idx}
                     className={"le-box" + (o.idx === sel ? " on" : "")}
                     onPointerDown={e => onDown(e, o, "move")}
                     style={{
                       left: `${o.x / W * 100}%`, top: `${o.y / H * 100}%`,
                       width: `${o.w / W * 100}%`, height: `${o.h / H * 100}%`,
                     }}>
                  <span className="le-tag">{o.이미지 ? "그림" : "글자"}</span>
                  <span className="le-grip"
                        onPointerDown={e => onDown(e, o, "size")} />
                </div>
              ))}
            </div>
            <p className="le-hint">
              상자를 끌면 옮겨지고, 오른쪽 아래 손잡이를 끌면 크기가 바뀝니다.
              저장하기 전까지는 파일이 안 바뀝니다.
            </p>
          </div>

          {/* 오른쪽 — 값으로 고치기 */}
          <div className="le-side">
            <div className="le-tabs">
              {objs.map(o => (
                <button key={o.idx}
                        className={"le-tab" + (o.idx === sel ? " on" : "")}
                        onClick={() => setSel(o.idx)}>
                  {o.이미지 ? "그림" : "글자"} {o.idx}
                  {draft[o.idx] && <span className="le-dot" />}
                </button>
              ))}
            </div>

            {cur && !cur.이미지 && (
              <>
                <label className="le-lab">글자</label>
                <textarea className="le-text" rows={7} value={cur.글자}
                          onChange={e => set(cur.idx, "글자", e.target.value)} />
                <p className="le-note">
                  <code>{"{serial}"}</code> 를 넣으면 발급 번호가 그 자리에 박힙니다.
                  <br />
                  <code>제조년월 :</code> 줄은 인쇄할 때 그 시점 값으로 갈아끼워집니다.
                </p>
                <div className="le-row">
                  <label>크기
                    <input type="number" step="0.5" min="1" max="72" value={cur.크기pt}
                           onChange={e => set(cur.idx, "크기pt", Number(e.target.value))} />
                    pt
                  </label>
                  <label>자간
                    <input type="number" step="10" min="100" max="1000" value={cur.자간}
                           onChange={e => set(cur.idx, "자간", Number(e.target.value))} />
                  </label>
                  <label className="le-chk">
                    <input type="checkbox" checked={!!cur.굵게}
                           onChange={e => set(cur.idx, "굵게", e.target.checked)} />
                    굵게
                  </label>
                </div>
              </>
            )}

            {cur && (
              <>
                <label className="le-lab">배치 (mm)</label>
                {/* 손으로 맞추면 1~2 dot 씩 어긋난다. 라벨이 작아 그게 눈에 띈다 */}
                <div className="le-row le-align">
                  <button className="btn-sm" onClick={() => set(cur.idx, "x", (W - cur.w) / 2)}>
                    가로 가운데
                  </button>
                  <button className="btn-sm" onClick={() => set(cur.idx, "y", (H - cur.h) / 2)}>
                    세로 가운데
                  </button>
                  <button className="btn-sm" onClick={() => {
                    set(cur.idx, "x", (W - cur.w) / 2);
                    set(cur.idx, "y", (H - cur.h) / 2);
                  }}>
                    한가운데
                  </button>
                </div>
                <div className="le-row">
                  {[["x", "왼쪽"], ["y", "위"], ["w", "폭"], ["h", "높이"]].map(([k, 이름]) => (
                    <label key={k}>{이름}
                      <input type="number" step="0.1" value={mm(cur[k])}
                             onChange={e => {
                               const v = dot(e.target.value);
                               // 그림은 한쪽만 고쳐도 나머지가 따라와야 안 찌그러진다
                               if (cur.이미지 && (k === "w" || k === "h") && cur.w && cur.h) {
                                 const r = cur.w / cur.h;
                                 set(cur.idx, "w", k === "w" ? v : v * r);
                                 set(cur.idx, "h", k === "h" ? v : v / r);
                               } else {
                                 set(cur.idx, k, v);
                               }
                             }} />
                    </label>
                  ))}
                </div>
                <p className="le-note">
                  용지 {data.라벨.가로mm}×{data.라벨.세로mm}mm 안에 들어와야 합니다.
                  넘으면 그만큼 인쇄에서 사라집니다.
                  {cur.이미지 && <><br />그림은 비율이 고정됩니다 — 한쪽을 바꾸면 나머지가 따라옵니다.</>}
                  <br />Shift 를 누르고 끌면 가로 또는 세로로만 움직입니다.
                </p>
              </>
            )}
          </div>
        </div>

        <div className="modal-actions">
          <span className="action-note">
            보이는 그대로 저장됩니다 · 저장 전에는 파일이 바뀌지 않습니다
          </span>
          <button className="btn" onClick={onClose}>닫기</button>
          <button className="btn" disabled={!바뀜} onClick={() => setDraft({})}>되돌리기</button>
          <button className="btn primary" disabled={!바뀜 || busy} onClick={save}>
            {busy ? "저장 중…" : "저장"}
          </button>
        </div>
      </div>
    </div>
  );
}

// 서식 파일이 없는 라벨에 파일을 만들어 준다.
// 빈 화면에서 그리지 않고 이미 검증된 서식을 복제한다 — 라벨은 배치·폰트·KC 마크가
// 규정에 걸린 물건이라, 맞는 것을 베껴 글자만 바꾸는 편이 안전하고 빠르다.
export function LabelCloneModal({ spec, 후보, onClose, onDone, showToast }) {
  const topRef = useTopOnOpen(spec.id);
  const [바탕, set바탕] = useState("");
  const [이름, set이름] = useState(`${spec.명의코드}_${spec.모델명}`.replace(/[\\/:*?"<>|]/g, "_"));
  const [busy, setBusy] = useState(false);

  // 규격이 같은 서식을 위로 올린다 — 같은 크기면 손볼 것이 훨씬 적다
  const 정렬 = [...후보].sort((a, b) => {
    const 같나 = (x) => (x.가로mm === spec.가로mm && x.세로mm === spec.세로mm) ? 0 : 1;
    return 같나(a) - 같나(b) || a.모델명.localeCompare(b.모델명);
  });

  const 만들기 = async () => {
    if (!바탕) { showToast("바탕이 될 서식을 고르세요"); return; }
    setBusy(true);
    try {
      const r = await api(`/serials/labels/${spec.id}/ezpx/clone`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 바탕_id: Number(바탕), 파일명: 이름.trim() }),
      });
      showToast(`서식을 만들었습니다 — ${r.바탕} 복제`);
      onDone(r.파일);          // 만들어진 경로를 넘겨 편집기가 바로 열리게 한다
    } catch (e) { showToast(errText(e)); } finally { setBusy(false); }
  };

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal modal-sm" ref={topRef} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>서식 만들기 — {spec.모델명}</h2>
        <div className="id-line">
          {spec.명의} · {spec.가로mm && spec.세로mm
            ? `${spec.가로mm}×${spec.세로mm}mm`
            : <span className="sr-warn">용지 규격 미지정</span>}
        </div>

        <label className="le-lab">바탕이 될 서식</label>
        <select value={바탕} onChange={e => set바탕(e.target.value)} style={{ width: "100%" }}>
          <option value="">고르세요</option>
          {정렬.map(l => (
            <option key={l.id} value={l.id}>
              {l.가로mm}×{l.세로mm} · {l.모델명}
              {l.가로mm === spec.가로mm && l.세로mm === spec.세로mm ? "  (규격 같음)" : ""}
            </option>
          ))}
        </select>

        <label className="le-lab">파일 이름</label>
        <input value={이름} onChange={e => set이름(e.target.value)} style={{ width: "100%" }} />
        <p className="le-note">
          라벨 폴더에 <code>{(이름 || "이름").trim()}.ezpx</code> 로 저장됩니다.
          만든 뒤 편집기에서 글자와 배치를 고치면 됩니다.
        </p>

        <div className="modal-actions">
          <button className="btn" onClick={onClose}>닫기</button>
          <button className="btn primary" disabled={busy || !바탕} onClick={만들기}>
            {busy ? "만드는 중…" : "만들고 편집하기"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function LabelPreviewModal({ spec, onClose, onEdit, onEditEzpx, showToast }) {
  const topRef = useTopOnOpen(spec.id);
  const [guide, setGuide] = useState(true);
  const [serial, setSerial] = useState("");
  const [mfg, setMfg] = useState(thisMonth());   // 라벨에 찍힐 제조년월
  const [n, setN] = useState(0);                 // 다시 그리기용
  const [busy, setBusy] = useState(false);
  const [again, setAgain] = useState(false);     // 시리얼 자리표시자 없는 서식 재확인
  const [정렬중, set정렬중] = useState(false);
  // 인쇄할 때 DB 값으로 바뀌는 줄. 그림만 봐서는 무엇이 원래 서식 글자이고 무엇이
  // 채워 넣은 값인지 구분이 안 된다 — 달라지는 줄을 글로 따로 보여 준다.
  const [채움, set채움] = useState(null);
  useEffect(() => {
    if (!spec.id || !spec.ezpx파일) return;
    api(`/serials/labels/${spec.id}/fill-check`).then(set채움).catch(e => { set채움(null); loadFail("서식 채움 확인")(e); });
  }, [spec.id, spec.ezpx파일, spec.모델명, spec.품명, spec.명의, spec.인증번호]);

  // 견본 인쇄 — 발급 번호를 쓰지 않는다. 진짜로 발급하면 폐기해도 그 번호는 되살아나지 않는다.
  const testPrint = async () => {
    setBusy(true);
    try {
      const r = await api(`/serials/labels/${spec.id}/test-print`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serial: serial || undefined, copies: 1,
                               allow_static: again, 제조년월: mfg || undefined }),
      });
      showToast((r.메시지 || "견본 1장 인쇄됨") +
                ` · 급지 ${r.feed_mm}mm` + (r.y_shift_mm ? ` · 세로보정 ${r.y_shift_mm}mm` : ""));      // 실제로 보낸 길이를 보여준다
      setAgain(false);
    } catch (e) {
      const msg = errText(e);
      if (/자리표시자/.test(msg)) { setAgain(true); showToast(msg); }
      else showToast(msg);
    } finally { setBusy(false); }
  };
  const src = `/serials/labels/${spec.id}/preview?guide=${guide ? 1 : 0}`
            + (serial ? `&serial=${encodeURIComponent(serial)}` : "")
            + (mfg ? `&mfg=${mfg}` : "") + `&_=${n}`;
  const 넘침 = spec.내용가로mm && spec.가로mm
    && (spec.내용가로mm > spec.가로mm + 0.8 || spec.내용세로mm > spec.세로mm + 0.8);

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal lp-modal" ref={topRef} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>{spec.모델명}</h2>
        <div className="id-line">
          {spec.명의}{spec.자사 ? "" : " (하청 명의)"} · {spec.가로mm}×{spec.세로mm}mm
          {!spec.규격확인 && <span className="sr-est">추정</span>}
          {넘침 && <span className="sr-warn"> · 내용이 용지를 넘습니다</span>}
        </div>

        <div className="lp-view"><img src={src} alt={`${spec.모델명} 라벨 미리보기`} /></div>

        <div className="lp-ctrl">
          <label className="sr-stop">
            <input type="checkbox" checked={guide}
                   onChange={e => setGuide(e.target.checked)} />
            용지 경계·눈금 표시
          </label>
          <input className="lp-serial" value={serial} placeholder="시리얼 넣어보기 (비우면 예시)"
                 onChange={e => setSerial(e.target.value)}
                 onKeyDown={e => { if (e.key === "Enter") setN(v => v + 1); }} />
          <label className="lp-mfg">
            제조년월
            <input type="month" value={mfg} max={monthsAhead(12)}
                   onChange={e => setMfg(e.target.value)} />
          </label>
          <button className="btn-sm" onClick={() => setN(v => v + 1)}>다시 그리기</button>
        </div>

        <p className="lp-hint">
          초록 실선이 등록된 용지 크기, 파란 점선이 서식 내용이 실제로 차지하는 범위입니다.
          점선이 실선을 넘으면 인쇄할 때 글자가 잘립니다.
          <br />
          제조년월은 서식에 박혀 있는 옛 날짜를 <b>인쇄할 때 갈아끼웁니다</b>.
          기본값은 이번 달이고, 예전에 만든 물건이면 그 달로, 미리 뽑을 물건이면
          앞으로 올 달로 바꾸면 됩니다 (12개월 뒤까지).
        </p>

        {채움 && (() => {
          const 내용 = 채움.바뀜.filter(x => !x.표기만);
          const 표기 = 채움.바뀜.length - 내용.length;
          return (
            <div className="lp-fill">
              <b>인쇄할 때 자동으로 채우는 줄</b>
              <span className="muted"> — 품명·모델명·등록번호·제조사를 라벨 정보에서 가져옴</span>
              {내용.length === 0 ? (
                <div className="muted">
                  서식에 박힌 글자와 라벨 정보가 같음
                  {표기 ? ` (공백·(주) 표기만 다른 줄 ${표기}개)` : ""}
                </div>
              ) : (
                <ul>
                  {내용.map((x, i) => (
                    <li key={i}>
                      <span className="lp-fill-k">{x.항목}</span>
                      <s>{x.서식 || "(빈칸)"}</s> → <b>{x.인쇄}</b>
                    </li>
                  ))}
                </ul>
              )}
              {채움.서식에없음.length > 0 && (
                <div className="muted">서식에 줄이 없어 안 찍힘: {채움.서식에없음.join(" · ")}</div>
              )}
              {!채움.시리얼자리 && (
                <div className="sr-owed">S/N 줄이 없음 — 발급 인쇄 때 한 번 더 묻습니다</div>
              )}
              <div className="muted">
                값이 틀리면 라벨 정보 수정에서 고칠 것. 그 칸의 글자가 라벨에 그대로 찍힘
              </div>
            </div>
          );
        })()}

        <div className="modal-actions">
          <span className="action-note">
            견본은 일련번호 <b>00000</b> 으로 나갑니다 — 발급 번호를 쓰지 않습니다
            <br />라벨을 갈아 끼웠으면 <b>용지 정렬</b>을 한 번 누르세요 (빈 라벨 1장)
          </span>
          <button className="btn" onClick={onClose}>닫기</button>
          <button className="btn" onClick={onEdit}>라벨 정보</button>
          <button className="btn" onClick={onEditEzpx}>서식 그리기</button>
          <button className="btn" disabled={정렬중} onClick={async () => {
            // 라벨을 갈아 끼운 뒤 한 번 누르면 첫 장부터 맞게 나온다
            set정렬중(true);
            try {
              const r = await api(`/serials/labels/${spec.id}/align`, { method: "POST" });
              showToast(r.메시지);
            } catch (e) { showToast(errText(e)); } finally { set정렬중(false); }
          }}>
            {정렬중 ? "정렬 중…" : "용지 정렬"}
          </button>
          <button className="btn primary" disabled={busy} onClick={testPrint}>
            {busy ? "인쇄 중…" : again ? "그래도 견본 인쇄" : "견본 1장 인쇄"}
          </button>
        </div>
      </div>
    </div>
  );
}

function CertResult({ r }) {
  if (r.확인불가) return <p className="lp-fill warn">전파연구원 조회 실패 ({r.확인불가})</p>;
  if (!r.있음) return (
    <p className="lp-fill bad">
      <b>등록부에 없는 번호입니다</b> — {r.사유}{" "}
      철자를 확인하세요 (업체 약호가 뒤집힌 오타가 실제로 있었습니다).
    </p>
  );
  return (
    <p className={"lp-fill" + (r.명의다름 ? " warn" : " ok")}>
      <b>{r.업체명}</b> · {r.기자재명칭} · 모델 {r.기본모델명 || "—"} · 인증일 {r.인증일}
      {r.명의다름 && <><br />등록 업체명이 이 서식의 명의와 다릅니다 — 확인하세요.</>}
      <br />
      {r.대장 ? `설비대장 #${r.대장.id} (${r.대장.법인}) 에 등록돼 있습니다`
              : "설비대장에는 없습니다 — migrate_kc_cert.py 로 올릴 수 있습니다"}
    </p>
  );
}

export function LabelSpecModal({ spec, showToast, onClose, onSaved }) {
  const topRef = useTopOnOpen(spec.id);
  const isNew = !spec.id;
  const [cert, setCert] = useState(null);
  const [certBusy, setCertBusy] = useState(false);
  const [f, setF] = useState({
    명의: spec.명의 || "", 명의코드: spec.명의코드 || "", 자사: spec.자사 ? 1 : 0,
    품명: spec.품명 || "", 모델명: spec.모델명 || "", 인증번호: spec.인증번호 || "",
    인증종류: spec.인증종류 || "KC인증", 제품군: spec.제품군 || "",
    발급중지: spec.발급중지 ? 1 : 0, ezpx파일: spec.ezpx파일 || "", 비고: spec.비고 || "",
    가로mm: spec.가로mm || "", 세로mm: spec.세로mm || "", dpi: spec.dpi || 300,
    세로보정mm: spec.세로보정mm ?? 0,
  });
  const [busy, setBusy] = useState(false);
  const [meas, setMeas] = useState(null);
  const set = (k, v) => setF(s => ({ ...s, [k]: v }));
  const issued = Object.values(spec.발급현황 || {}).reduce((a, b) => a + b, 0);

  const save = async () => {
    if (!f.명의.trim() || !f.명의코드.trim() || !f.모델명.trim()) {
      showToast("명의·명의코드·모델명은 필수"); return;
    }
    setBusy(true);
    try {
      const body = { ...f };
      // 빈 칸은 아예 안 보낸다 — 서버가 0 으로 오해하지 않도록
      ["가로mm", "세로mm", "세로보정mm"].forEach(k => {
        if (body[k] === "" || body[k] === null) delete body[k];
        else body[k] = Number(body[k]);
      });
      await api(isNew ? "/serials/labels" : `/serials/labels/${spec.id}`, {
        method: isNew ? "POST" : "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      showToast(isNew ? "라벨 서식 추가됨" : "저장됨"); onSaved();
    } catch (e) { showToast(errText(e)); } finally { setBusy(false); }
  };
  // 서식을 새로 받았을 때 규격이 바뀌었는지 서버가 파일을 다시 읽어 알려준다
  const measure = async () => {
    try {
      const r = await api(`/serials/labels/${spec.id}/measure`, { method: "POST" });
      setMeas(r);
      if (r.제안규격 && !r.일치 &&
          window.confirm(`${r.메시지}\n\n제안값으로 바꿀까요?`)) {
        set("가로mm", r.제안규격.가로mm); set("세로mm", r.제안규격.세로mm);
      }
    } catch (e) { showToast(errText(e)); }
  };
  const del = async () => {
    if (!window.confirm(`${f.모델명} 라벨 서식을 지웁니다.`)) return;
    try {
      await api(`/serials/labels/${spec.id}`, { method: "DELETE" });
      showToast("삭제됨"); onSaved();
    } catch (e) { showToast(errText(e)); }
  };

  async function checkCert() {
    setCertBusy(true);
    try {
      setCert(await api(`/serials/cert-check?번호=${encodeURIComponent(f.인증번호.trim())}`
                        + `&명의=${encodeURIComponent(f.명의 || "")}`));
    } catch (e) {
      showToast(e.message, "error");
    } finally {
      setCertBusy(false);
    }
  }

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal ls-modal" ref={topRef} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>{isNew ? "라벨 등록" : "라벨 정보 수정"}</h2>
        <div className="id-line">
          {issued ? `이미 ${issued}개 발급됨 — 명의코드·제품군은 잠김` : "아직 발급 이력 없음"}
        </div>
        <div className="sr-form" style={{ maxWidth: "none" }}>
          <label>명의(제조사)</label>
          <input value={f.명의} placeholder="라벨에 찍히는 회사명 (예: (주)가상상사)"
                 onChange={e => set("명의", e.target.value)} />
          <label>명의코드</label>
          <input value={f.명의코드} maxLength={6} placeholder="시리얼 앞자리 (예: HMN)"
                 style={{ textTransform: "uppercase" }}
                 disabled={!!issued} onChange={e => set("명의코드", e.target.value)} />
          <label>구분</label>
          <select value={f.자사} onChange={e => set("자사", Number(e.target.value))}>
            <option value={1}>자사 명의</option>
            <option value={0}>하청 명의 (그 업체 인증으로 출하)</option>
          </select>
          <label>모델명</label>
          <input value={f.모델명} placeholder="라벨에 찍히는 그대로 (파생 설명은 비고에)"
                 onChange={e => set("모델명", e.target.value)} />
          <label>품명</label>
          <input value={f.품명} placeholder="예: VMS Main Control Unit(MCU)"
                 onChange={e => set("품명", e.target.value)} />
          <label>등록·인증번호</label>
          <div className="ls-size">
            <input value={f.인증번호} placeholder="공백 없이 (예: R-R-hMN-HMN-MCU-V10)"
                   onChange={e => { set("인증번호", e.target.value); setCert(null); }} />
            <button type="button" className="btn-sm" disabled={!f.인증번호 || certBusy}
                    onClick={checkCert}>
              {certBusy ? "조회 중" : "등록부 조회"}
            </button>
          </div>
          {cert && <CertResult r={cert} />}
          <label>인증종류</label>
          <select value={f.인증종류} onChange={e => set("인증종류", e.target.value)}>
            {["KC인증", "KS인증", "적합등록", "안전인증", "공급자적합성"].map(v =>
              <option key={v} value={v}>{v}</option>)}
          </select>
          <label>제품군</label>
          <input value={f.제품군} maxLength={6} placeholder="시리얼 가운데 (예: MCU)"
                 style={{ textTransform: "uppercase" }}
                 disabled={!!issued} onChange={e => set("제품군", e.target.value)} />
          <label>용지 규격</label>
          <div className="ls-size">
            <input type="number" step="0.1" min="5" max="300" value={f.가로mm}
                   placeholder="가로" onChange={e => set("가로mm", e.target.value)} />
            <span>×</span>
            <input type="number" step="0.1" min="5" max="300" value={f.세로mm}
                   placeholder="세로" onChange={e => set("세로mm", e.target.value)} />
            <span>mm</span>
            <select value={f.dpi} onChange={e => set("dpi", Number(e.target.value))}>
              {[203, 300, 600].map(d => <option key={d} value={d}>{d} dpi</option>)}
            </select>
            {!isNew && f.ezpx파일 &&
              <button type="button" className="btn-sm" onClick={measure}>서식에서 재측정</button>}
          </div>
          <label>세로 보정</label>
          <div className="ls-size">
            <input type="number" step="0.1" min="-10" max="10" value={f.세로보정mm}
                   style={{ width: 70 }}
                   onChange={e => set("세로보정mm", e.target.value)} />
            <span>mm</span>
            <span className="hint-inline">
              인쇄가 <b>위로 쏠리면 +</b>, 아래로 쏠리면 −. 그만큼 내용을 밀어 줍니다.
              프린터가 센서로 잡는 라벨 시작점이 실제 앞머리와 조금 어긋나서 생기는
              것이라 계산으로는 알 수 없습니다 — 한 장 뽑아 보고 눈으로 재서 넣으세요.
              급지 길이는 그대로 {f.세로mm || "—"}mm 입니다.
            </span>
          </div>
          <label>서식 파일</label>
          <input value={f.ezpx파일} placeholder="Z:\공용\...\가상상사 VMS MCU.ezpx"
                 onChange={e => set("ezpx파일", e.target.value)} />
          <label>비고</label>
          <input value={f.비고} onChange={e => set("비고", e.target.value)} />
        </div>
        <p className="lp-hint">
          <b>명의·품명·모델명·등록·인증번호는 인쇄할 때 서식 줄에 그대로 들어갑니다</b>
          ('제조사 :', '품명 :', '모델명 :', '등록번호 :'/'인증번호 :').
          설명이나 파생 모델 목록은 비고에 적으세요. ㈜는 (주)로 바꿔 찍고,
          서식의 '/한국' 같은 국가 표기는 그대로 둡니다.
        </p>
        <label className="sr-stop" style={{ marginTop: 12 }}>
          <input type="checkbox" checked={!!f.발급중지}
                 onChange={e => set("발급중지", e.target.checked ? 1 : 0)} />
          발급중지 — 조회는 되지만 새로 발급하지 않음 (구형·단종)
        </label>
        {!isNew && spec.ezpx파일 && f.가로mm && f.세로mm && (
          <div className="lp-view small">
            <img src={`/serials/labels/${spec.id}/preview?guide=1&_=${f.가로mm}x${f.세로mm}`}
                 alt="서식 미리보기" />
          </div>
        )}
        {(meas || spec.내용가로mm) && (
          <div className="sr-preview" style={{ marginTop: 12 }}>
            {meas ? meas.메시지
                  : `서식 내용 실측 ${spec.내용가로mm} x ${spec.내용세로mm} mm`}
            {!spec.규격확인 && !meas &&
              <span className="sr-est">추정값 — 실물 확인 후 저장하면 확정됨</span>}
          </div>
        )}
        {f.명의코드 && f.제품군 && (
          <div className="sr-preview" style={{ marginTop: 8 }}>
            시리얼 예시 <b>{f.명의코드.toUpperCase()}-{f.제품군.toUpperCase()}
            -{String(new Date().getFullYear() % 100).padStart(2, "0")}-0001</b>
          </div>
        )}
        <div className="modal-actions">
          {!isNew && !issued && <button className="btn danger" onClick={del}>삭제</button>}
          <button className="btn" onClick={onClose}>취소</button>
          <button className="btn primary" disabled={busy} onClick={save}>
            {busy ? "저장 중…" : "저장"}
          </button>
        </div>
      </div>
    </div>
  );
}
