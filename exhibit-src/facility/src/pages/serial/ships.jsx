// KC 시리얼 · 출고  (pages/serial.jsx 993~1315행에서 그대로 옮김, 2026-10-04)
import { LoadError, useLoadError } from "../../ui/load-error.jsx";
import { useCallback, useEffect, useRef, useState } from "react";
import { API_BASE, api, errText, loadFail } from "../../lib/api.js";

// ─── 출고 ──────────────────────────────────────────────────
export function SerialShips({ showToast, isAdmin, onChanged }) {
  const { loadError, failLoad, clearLoadError, attempt, retryLoad } = useLoadError();
  const [list, setList] = useState(null);
  const [open, setOpen] = useState(null);
  const [detail, setDetail] = useState(null);
  const [cand, setCand] = useState(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(() => new Set());
  const [nw, setNw] = useState({ 거래처: "", 발주처: "", 현장: "", 출고일: "", 참조: "" });
  const [lot, setLot] = useState("");        // 일괄 지정할 공구
  const [spot, setSpot] = useState("");      // 일괄 지정할 설치위치
  const [psel, setPsel] = useState(() => new Set());   // 위치 지정 대상
  const [paste, setPaste] = useState("");    // 엑셀에서 복사해 온 표
  const [showPaste, setShowPaste] = useState(false);
  const [cbid, setCbid] = useState("");      // 후보를 발급 블록으로 좁히기
  const [blocks, setBlocks] = useState([]);
  const candIdx = useRef(null);              // Shift+클릭 구간 선택 기준점 (후보)
  const placeIdx = useRef(null);             // 〃 (연결된 개체 — 공구 나눌 때)

  const load = useCallback(() => {
    clearLoadError();
    api("/serials/shipments").then(d => setList(d.items))
      .catch(failLoad);
  }, [attempt]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    api("/serials/blocks?limit=50").then(d => setBlocks(d.items)).catch(loadFail("발급 블록 목록"));
  }, []);
  const loadDetail = useCallback(() => {
    if (!open) { setDetail(null); return; }
    api(`/serials/shipments/${open}`).then(setDetail).catch(loadFail("출고 상세"));
    // 한 블록을 통째로 내보내는 일이 많아 넉넉히 받는다 (블록 지정 시 2000)
    const p = new URLSearchParams({ 상태: "부착", limit: cbid ? "2000" : "300" });
    if (q) p.set("q", q);
    if (cbid) p.set("블록_id", cbid);
    api(`/serials/units?${p}`)
      .then(d => {
        // 목록 기본은 최신순(내림차순)인데, 고르는 화면에서는 번호가 올라가는 편이 낫다.
        // '앞의 20개가 1공구' 처럼 구간으로 집는 일이 많기 때문.
        const rows = [...d.items].sort((a, b) => a.시리얼.localeCompare(b.시리얼));
        setCand(rows); setSel(new Set()); candIdx.current = null;
      })
      .catch(loadFail("출고할 개체 목록"));
  }, [open, q, cbid]);
  useEffect(() => { loadDetail(); }, [loadDetail]);

  // 40개를 한 개씩 찍는 것을 없애는 부분.
  // Shift+클릭이면 직전에 찍은 것부터 여기까지를 한꺼번에 켜거나 끈다.
  const pick = (i, shift) => {
    setSel(s => {
      const n = new Set(s);
      const id = cand[i].id;
      if (shift && candIdx.current !== null && cand[candIdx.current]) {
        const [a, b] = [candIdx.current, i].sort((x, y) => x - y);
        const 켠다 = !n.has(id);
        for (let k = a; k <= b; k++) 켠다 ? n.add(cand[k].id) : n.delete(cand[k].id);
      } else {
        n.has(id) ? n.delete(id) : n.add(id);
      }
      return n;
    });
    candIdx.current = i;
  };

  const create = async () => {
    if (!nw.거래처.trim()) { showToast("거래처를 입력하세요"); return; }
    try {
      const r = await api("/serials/shipments", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nw),
      });
      setNw({ 거래처: "", 발주처: "", 현장: "", 출고일: "", 참조: "" });
      showToast("출고 건 생성됨"); load(); setOpen(r.id); onChanged();
    } catch (e) { showToast(errText(e)); }
  };
  const assign = async () => {
    if (!sel.size) { showToast("연결할 시리얼을 고르세요"); return; }
    try {
      const r = await api(`/serials/shipments/${open}/assign`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: [...sel] }),
      });
      showToast(r.메시지); loadDetail(); load(); onChanged();
    } catch (e) { showToast(errText(e)); }
  };
  // 공구만 먼저 묶고 나중에 지점을 채우는 식으로 나눠 쓸 수 있어야 한다.
  // 비워 둔 칸은 아예 안 보내서 기존 값이 지워지지 않게 한다.
  const place = async () => {
    if (!psel.size) { showToast("위치를 지정할 시리얼을 고르세요"); return; }
    if (!lot.trim() && !spot.trim()) { showToast("공구나 설치위치를 입력하세요"); return; }
    try {
      const r = await api("/serials/units/place", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ids: [...psel],
          ...(lot.trim() ? { 공구: lot.trim() } : {}),
          ...(spot.trim() ? { 설치위치: spot.trim() } : {}),
        }),
      });
      showToast(r.메시지); setPsel(new Set()); setSpot(""); loadDetail();
    } catch (e) { showToast(errText(e)); }
  };
  const applyPaste = async () => {
    if (!paste.trim()) { showToast("붙여넣은 내용이 없습니다"); return; }
    try {
      const r = await api("/serials/units/place-paste", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: paste }),
      });
      showToast(r.메시지);
      if (r.적용) { setPaste(""); setShowPaste(false); loadDetail(); }
    } catch (e) { showToast(errText(e)); }
  };
  // 연결된 개체를 구간으로 집는다. 40개를 20/20 으로 나누는 자리라 여기가 제일 잦다.
  const pickPlace = (i, shift) => {
    const rows = detail ? detail.개체 : [];
    setPsel(s => {
      const n = new Set(s);
      const id = rows[i].id;
      if (shift && placeIdx.current !== null && rows[placeIdx.current]) {
        const [a, b] = [placeIdx.current, i].sort((x, y) => x - y);
        const 켠다 = !n.has(id);
        for (let k = a; k <= b; k++) 켠다 ? n.add(rows[k].id) : n.delete(rows[k].id);
      } else {
        n.has(id) ? n.delete(id) : n.add(id);
      }
      return n;
    });
    placeIdx.current = i;
  };
  const unassign = async (uid) => {
    try {
      const r = await api(`/serials/shipments/${open}/unassign`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: [uid] }),
      });
      showToast(r.메시지); loadDetail(); load(); onChanged();
    } catch (e) { showToast(errText(e)); }
  };

  if (loadError) return <LoadError message={loadError} onRetry={retryLoad} />;
  if (!list) return <div className="loading">불러오는 중…</div>;
  return (
    <div className="sr-ships">
      <div className="sr-card">
        <h3>출고 건</h3>
        {isAdmin && (
          <div className="sr-filter">
            <input placeholder="거래처 (대금 상대)" value={nw.거래처}
                   onChange={e => setNw(v => ({ ...v, 거래처: e.target.value }))} />
            <input placeholder="발주처 (예: 일산시)" value={nw.발주처}
                   onChange={e => setNw(v => ({ ...v, 발주처: e.target.value }))} />
            <input placeholder="현장·사업명 (계약서 건명)" value={nw.현장}
                   onChange={e => setNw(v => ({ ...v, 현장: e.target.value }))} style={{ width: 200 }} />
            <input type="date" value={nw.출고일}
                   onChange={e => setNw(v => ({ ...v, 출고일: e.target.value }))} />
            <input placeholder="발주·전표번호 (선택)" value={nw.참조}
                   onChange={e => setNw(v => ({ ...v, 참조: e.target.value }))} />
            <button className="btn-sm" onClick={create}>+ 출고 건 추가</button>
          </div>
        )}
        {!list.length ? <div className="dp-hint">출고 건이 없음</div> : (
          <table className="dp-table">
            <thead><tr>
              <th style={{ width: "20%" }}>거래처</th><th style={{ width: "16%" }}>발주처</th>
              <th style={{ width: "22%" }}>현장</th><th style={{ width: "12%" }}>출고일</th>
              <th style={{ width: "8%" }}>수량</th><th></th>
            </tr></thead>
            <tbody>
              {list.map(s => (
                <tr key={s.id} className={open === s.id ? "sr-open" : ""}>
                  <td>{s.거래처}</td>
                  <td>{s.발주처 || <span className="muted">—</span>}</td>
                  <td>{s.현장 || <span className="muted">—</span>}
                      {s.참조 && <span className="sr-ref">{s.참조}</span>}</td>
                  <td>{s.출고일 || "—"}</td><td>{s.개체수}</td>
                  <td><button className="btn-sm"
                              onClick={() => setOpen(open === s.id ? null : s.id)}>
                    {open === s.id ? "닫기" : "열기"}
                  </button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {open && detail && (
        <div className="sr-card">
          <h3>
            {detail.출고.현장 || detail.출고.거래처} — 연결된 시리얼 {detail.개체.length}건
            {detail.출고.발주처 && <span className="sr-sub"> · 발주 {detail.출고.발주처}</span>}
          </h3>
          {!!detail.개체.length && (
            <div className="sr-lotsum">
              {Object.entries(detail.공구별 || {}).map(([k, v]) => (
                <span key={k} className={"sr-lotchip" + (k === "(미지정)" ? " none" : "")}>
                  {k} <b>{v}</b>
                </span>
              ))}
              <a className="btn-sm" href={`${API_BASE}/serials/shipments/${open}/csv`}>명세 CSV</a>
              <a className="btn-sm" href={`${API_BASE}/serials/shipments/${open}/csv?enc=cp949`} title="엑셀에서 열 때 한글이 안 깨지는 인코딩(cp949)">엑셀용</a>
            </div>
          )}
          {!detail.개체.length ? <div className="dp-hint">아직 연결된 시리얼이 없음</div> : (
            <>
              {isAdmin && (
                <div className="sr-filter sr-placebar">
                  <input placeholder="공구 (예: 1공구)" value={lot}
                         onChange={e => setLot(e.target.value)} style={{ width: 130 }} />
                  <input placeholder="설치위치 (예: 일산역 3번출구)" value={spot}
                         onChange={e => setSpot(e.target.value)} style={{ width: 210 }} />
                  <button className="btn-sm" disabled={!psel.size} onClick={place}>
                    선택에 지정 {psel.size ? `(${psel.size})` : ""}
                  </button>
                  <button className="btn-sm" onClick={() => setShowPaste(v => !v)}>
                    {showPaste ? "붙여넣기 닫기" : "엑셀 붙여넣기"}
                  </button>
                  <span className="dp-hint">
                    비워 둔 칸은 기존 값을 지우지 않음 · Shift+클릭이면 구간 선택
                  </span>
                </div>
              )}
              {isAdmin && showPaste && (
                <div className="sr-paste">
                  <textarea value={paste} onChange={e => setPaste(e.target.value)} rows={6}
                            placeholder={"엑셀에서 세 열을 복사해 그대로 붙여넣기\n"
                                       + "시리얼\t공구\t설치위치\n"
                                       + "ULMP-BIT-26-0001\t1공구\t일산역 3번출구"} />
                  <div className="sr-paste-foot">
                    <span className="dp-hint">
                      한 줄에 하나. 탭이나 쉼표로 나뉘며, 없는 시리얼은 건너뛰고 알려 줌
                    </span>
                    <button className="btn-sm primary" onClick={applyPaste}>붙여넣은 대로 반영</button>
                  </div>
                </div>
              )}
              <table className="dp-table">
                <thead><tr>
                  {isAdmin && <th style={{ width: 30 }}>
                    <input type="checkbox"
                           checked={!!detail.개체.length && psel.size === detail.개체.length}
                           onChange={e => setPsel(e.target.checked
                             ? new Set(detail.개체.map(u => u.id)) : new Set())} />
                  </th>}
                  <th style={{ width: "20%" }}>시리얼</th>
                  <th style={{ width: "18%" }}>모델</th>
                  <th style={{ width: "12%" }}>공구</th>
                  <th style={{ width: "24%" }}>설치위치</th>
                  <th style={{ width: "12%" }}>제조일</th><th></th>
                </tr></thead>
                <tbody>
                  {detail.개체.map((u, i) => (
                    <tr key={u.id} className={psel.has(u.id) ? "sr-picked" : ""}>
                      {isAdmin && <td>
                        <input type="checkbox" checked={psel.has(u.id)} onChange={() => {}}
                               onClick={e => pickPlace(i, e.shiftKey)} />
                      </td>}
                      <td className="mono">{u.시리얼}</td>
                      <td>{u.모델명}</td>
                      <td>{u.공구 || <span className="muted">—</span>}</td>
                      <td>{u.설치위치 || <span className="muted">—</span>}</td>
                      <td>{u.제조일 || "—"}</td>
                      <td>{isAdmin && <button className="btn-sm" onClick={() => unassign(u.id)}>해제</button>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {isAdmin && (
            <>
              <h3 style={{ marginTop: 16 }}>연결할 시리얼 고르기</h3>
              <div className="sr-filter">
                <select value={cbid} onChange={e => setCbid(e.target.value)} style={{ maxWidth: 280 }}>
                  <option value="">발급 블록 전체</option>
                  {blocks.map(b => (
                    <option key={b.id} value={b.id}>
                      {b.범위} ({b.개체수}개) · {b.모델명}
                    </option>
                  ))}
                </select>
                <input placeholder="시리얼·모델 검색" value={q} onChange={e => setQ(e.target.value)} />
                <button className="btn-sm" disabled={!cand || !cand.length}
                        onClick={() => setSel(new Set((cand || []).map(u => u.id)))}>
                  보이는 것 전부 {cand && cand.length ? `(${cand.length})` : ""}
                </button>
                <button className="btn-sm" disabled={!sel.size} onClick={() => setSel(new Set())}>
                  선택 해제
                </button>
                <button className="btn-sm primary" disabled={!sel.size} onClick={assign}>
                  선택 연결 {sel.size ? `(${sel.size})` : ""}
                </button>
              </div>
              <div className="dp-hint" style={{ marginBottom: 8 }}>
                부착 완료된 것만 후보로 뜸 — 라벨을 붙여야 출고할 수 있음 ·
                한 블록을 통째로 내보낼 때는 위에서 블록을 고르고 <b>보이는 것 전부</b> ·
                Shift+클릭이면 구간 선택
              </div>
              {!cand || !cand.length ? (
                <div className="dp-hint">
                  {cbid ? "이 블록에 부착 상태인 시리얼이 없음"
                        : "부착 상태인 시리얼이 없음"} — 개체 탭에서 먼저 부착 처리하세요
                </div>
              ) : (
                <div className="sr-cand">
                  {cand.map((u, i) => (
                    <label key={u.id} className={"sr-cand-item" + (sel.has(u.id) ? " on" : "")}>
                      <input type="checkbox" checked={sel.has(u.id)} onChange={() => {}}
                             onClick={e => pick(i, e.shiftKey)} />
                      <span className="mono">{u.시리얼}</span>
                      <span className="muted">{u.모델명}</span>
                    </label>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
