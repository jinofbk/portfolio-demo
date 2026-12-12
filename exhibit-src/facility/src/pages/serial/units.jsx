// KC 시리얼 · 개체 — 번호 하나하나의 상태·설치처  (pages/serial.jsx 838~992행에서 그대로 옮김, 2026-10-04)
import { LoadError, useLoadError } from "../../ui/load-error.jsx";
import { useCallback, useEffect, useRef, useState } from "react";
import { api, errText, loadFail } from "../../lib/api.js";
import { 제품군목록 } from "../../lib/consts.js";
import { SERIAL_ST } from "./shared.js";

// ─── 개체 ──────────────────────────────────────────────────
export function SerialUnits({ showToast, isAdmin, onChanged }) {
  const { loadError, failLoad, clearLoadError, attempt, retryLoad } = useLoadError();
  const [data, setData] = useState(null);
  const [q, setQ] = useState("");
  const [fam, setFam] = useState("");
  const [co, setCo] = useState("");
  const [st, setSt] = useState("");
  const [bid, setBid] = useState("");          // 발급 블록으로 좁히기
  const [sel, setSel] = useState(() => new Set());
  const [made, setMade] = useState(() => new Date().toISOString().slice(0, 10));
  const [opts, setOpts] = useState({ 제품군목록: [], 명의목록: [] });
  const [blocks, setBlocks] = useState([]);
  const lastIdx = useRef(null);                // Shift+클릭 구간 선택 기준점

  const load = useCallback(() => {
    clearLoadError();
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (fam) p.set("제품군", fam);
    if (co) p.set("명의코드", co);
    if (st) p.set("상태", st);
    if (bid) { p.set("블록_id", bid); p.set("limit", "2000"); }
    api(`/serials/units?${p}`).then(d => { setData(d); setSel(new Set()); lastIdx.current = null; })
      .catch(failLoad);
  }, [q, fam, co, st, bid, attempt]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { api("/serials/labels").then(setOpts).catch(loadFail("라벨 서식 목록")); }, []);
  useEffect(() => {
    api("/serials/blocks?limit=50").then(d => setBlocks(d.items)).catch(loadFail("발급 블록 목록"));
  }, []);

  // Shift+클릭이면 직전에 찍은 줄부터 여기까지를 한꺼번에 처리한다.
  // 40개를 한 개씩 찍는 것을 없애려는 것이 목적.
  const toggle = (id, i, shift) => {
    setSel(s => {
      const n = new Set(s);
      const rows = data ? data.items : [];
      if (shift && lastIdx.current !== null && rows[lastIdx.current]) {
        const [a, b] = [lastIdx.current, i].sort((x, y) => x - y);
        const 켠다 = !n.has(id);
        for (let k = a; k <= b; k++) 켠다 ? n.add(rows[k].id) : n.delete(rows[k].id);
      } else {
        n.has(id) ? n.delete(id) : n.add(id);
      }
      return n;
    });
    lastIdx.current = i;
  };
  const allShown = data ? data.items.map(u => u.id) : [];
  const allOn = allShown.length > 0 && allShown.every(i => sel.has(i));

  const change = async (상태) => {
    if (!sel.size) { showToast("시리얼을 고르세요"); return; }
    if (상태 === "폐기" && !window.confirm(
      `${sel.size}건을 폐기합니다.\n\n폐기된 번호는 다시 쓸 수 없고 되돌릴 수 없습니다.`)) return;
    try {
      const r = await api("/serials/units/status", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: [...sel], 상태, 제조일: made }),
      });
      showToast(r.메시지); load(); onChanged();
    } catch (e) { showToast(errText(e)); }
  };

  if (loadError) return <LoadError message={loadError} onRetry={retryLoad} />;
  if (!data) return <div className="loading">불러오는 중…</div>;
  return (
    <div className="sr-card">
      <div className="sr-filter">
        <input placeholder="시리얼·모델·명의·거래처·현장·공구·설치위치 검색" value={q}
               onChange={e => setQ(e.target.value)} style={{ width: 260 }} />
        <select value={co} onChange={e => setCo(e.target.value)}>
          <option value="">명의 전체</option>
          {(opts.명의목록 || []).map(v => (
            <option key={v.명의코드} value={v.명의코드}>
              {v.명의코드} · {v.명의}{v.자사 ? "" : " (하청)"}
            </option>
          ))}
        </select>
        <select value={fam} onChange={e => setFam(e.target.value)}>
          <option value="">제품군 전체</option>
          {(opts.제품군목록 || []).map(f => <option key={f} value={f}>{f}</option>)}
        </select>
        <select value={st} onChange={e => setSt(e.target.value)}>
          <option value="">상태 전체</option>
          {SERIAL_ST.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={bid} onChange={e => setBid(e.target.value)} style={{ maxWidth: 260 }}>
          <option value="">발급 블록 전체</option>
          {blocks.map(b => (
            <option key={b.id} value={b.id}>{b.범위} ({b.개체수}개)</option>
          ))}
        </select>
        <span className="dp-hint">{data.total}건</span>
        {isAdmin && (
          <span className="sr-bulk">
            <label>제조일</label>
            <input type="date" value={made} onChange={e => setMade(e.target.value)} />
            <button className="btn-sm" disabled={!sel.size} onClick={() => change("부착")}>
              부착 처리 {sel.size ? `(${sel.size})` : ""}
            </button>
            <button className="btn-sm danger" disabled={!sel.size} onClick={() => change("폐기")}>
              폐기
            </button>
            <span className="dp-hint">Shift+클릭 = 구간 선택</span>
          </span>
        )}
      </div>

      {!data.items.length ? <div className="dp-hint">해당하는 시리얼이 없음</div> : (
        <table className="dp-table sr-units">
          <thead><tr>
            {isAdmin && <th style={{ width: 30 }}>
              <input type="checkbox" checked={allOn}
                     onChange={() => setSel(allOn ? new Set() : new Set(allShown))} />
            </th>}
            <th style={{ width: "17%" }}>시리얼</th>
            <th className="col-narrow" style={{ width: "14%" }}>명의</th>
            <th style={{ width: "14%" }}>모델</th><th style={{ width: "7%" }}>상태</th>
            <th className="col-narrow" style={{ width: "9%" }}>제조일</th>
            <th style={{ width: "16%" }}>출고처</th>
            <th style={{ width: "23%" }}>설치처</th>
          </tr></thead>
          <tbody>
            {data.items.map(u => (
              <tr key={u.id} className={u.상태 === "폐기" ? "sr-dead" : ""}>
                {isAdmin && <td>
                  <input type="checkbox" checked={sel.has(u.id)} onChange={() => {}}
                         onClick={e => toggle(u.id, data.items.indexOf(u), e.shiftKey)} />
                </td>}
                <td className="mono">{u.시리얼}</td>
                <td className="col-narrow">
                  {u.명의}{u.자사 ? "" : <span className="sr-oem-tag">하청</span>}
                </td>
                <td>{u.모델명}</td>
                <td><span className={"sr-st sr-" + u.상태}>{u.상태}</span></td>
                <td className="col-narrow">{u.제조일 || "—"}</td>
                <td>{u.거래처 ? `${u.거래처}${u.출고일 ? ` (${u.출고일})` : ""}` : "—"}</td>
                <td className="sr-place">
                  {u.현장 && <span className="sr-site">{u.현장}</span>}
                  {u.공구 && <span className="sr-lot">{u.공구}</span>}
                  {u.설치위치 || (!u.현장 && !u.공구 ? "—" : "")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {data.total > data.items.length && (
        <div className="dp-hint" style={{ marginTop: 8 }}>
          {data.items.length}건만 표시됨 (전체 {data.total}건) — 검색·필터로 좁히세요
        </div>
      )}
    </div>
  );
}
