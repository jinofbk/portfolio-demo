// KC 시리얼 · 블록 — 사업 지정·위치 추적  (pages/serial.jsx 487~681행에서 그대로 옮김, 2026-10-04)
import { useState } from "react";
import { api, errText } from "../../lib/api.js";
import { 오늘 } from "./shared.js";

// ─── 사업(이카운트 프로젝트) ───────────────────────────────
//   블록이 어느 사업 건인지. 명의만으로는 못 가른다 — 어우리는 강진광주선_2(P26060)와
//   함양울산선(P26070) 두 사업에 다 걸려 있다. 목록은 buyflow 가 이카운트에서 받아 둔 것.
//   그 명의의 발주처가 맞는 프로젝트를 위에, 나머지는 아래에 둔다.
//   프로젝트가 수백 개라 고르기 어렵다 — 옆 검색칸에 코드·사업명·발주처 일부를 치면
//   목록이 줄고, 하나만 남으면 바로 그걸 고른다. 이미 고른 것은 검색과 상관없이 남긴다.
export function ProjectSelect({ prj, 명의코드, value, onChange }) {
  const [q, setQ] = useState("");
  if (!prj) return <span className="dp-hint">프로젝트 불러오는 중…</span>;
  if (prj.error) return <span className="sr-warn">{prj.error}</span>;
  const 맞는것 = new Set((명의코드 && prj.명의별[명의코드]) || []);
  const 낱말 = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const 걸림 = p => p.code === value || 낱말.every(w =>
    `${p.code} ${p.name} ${p.client_name || ""}`.toLowerCase().includes(w));
  const 보임 = prj.items.filter(걸림);
  const 옵션 = p => (
    <option key={p.code} value={p.code}>
      {p.code} · {p.name}{p.client_name ? ` (${p.client_name})` : ""}
    </option>
  );
  const 검색 = v => {
    setQ(v);
    const ws = v.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const hit = ws.length ? prj.items.filter(p =>
      ws.every(w => `${p.code} ${p.name} ${p.client_name || ""}`.toLowerCase().includes(w))) : [];
    if (hit.length === 1) onChange(hit[0].code);
  };
  return (
    <span className="prj-pick">
      <input type="search" placeholder="사업 검색 (코드·이름·발주처)" value={q}
             onChange={e => 검색(e.target.value)} />
      <select value={value} onChange={e => onChange(e.target.value)}>
        <option value="">{낱말.length ? `— ${보임.length}개 찾음 —` : "— 지정 안 함 —"}</option>
        {보임.some(p => 맞는것.has(p.code)) && (
          <optgroup label="이 명의가 발주처인 프로젝트">
            {보임.filter(p => 맞는것.has(p.code)).map(옵션)}
          </optgroup>
        )}
        <optgroup label="그 외 프로젝트">
          {보임.filter(p => !맞는것.has(p.code)).map(옵션)}
        </optgroup>
      </select>
    </span>
  );
}

export function BlockProject({ block: b, prj, isAdmin, showToast, onDone }) {
  const [고침, set고침] = useState(false);
  const [v, setV] = useState(b.프로젝트코드 || "");
  const [busy, setBusy] = useState(false);
  const 저장 = async () => {
    setBusy(true);
    try {
      const r = await api(`/serials/blocks/${b.id}/project`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 프로젝트코드: v }),
      });
      showToast(r.메시지);
      set고침(false); onDone();
    } catch (e) { showToast(errText(e)); } finally { setBusy(false); }
  };
  if (고침) return (
    <div className="sr-project-edit">
      <ProjectSelect prj={prj} 명의코드={b.명의코드} value={v} onChange={setV} />
      <button className="btn-sm primary" disabled={busy} onClick={저장}>저장</button>
      <button className="btn-sm" onClick={() => { set고침(false); setV(b.프로젝트코드 || ""); }}>취소</button>
    </div>
  );
  return (
    <div className="sr-project">
      {b.프로젝트코드
        ? <span className="muted" title={b.프로젝트명}><span className="mono">{b.프로젝트코드}</span> {b.프로젝트명}</span>
        : <span className="sr-owed">사업 미지정</span>}
      {isAdmin && (
        <button className="btn-sm ghost" onClick={() => { setV(b.프로젝트코드 || ""); set고침(true); }}>
          {b.프로젝트코드 ? "변경" : "지정"}
        </button>
      )}
    </div>
  );
}

// ─── 블록 인계 · 사용보고 ──────────────────────────────────
//   스티커 뭉치를 하도처에 넘기면 낱장 추적은 그 순간 끝난다. 어느 번호를 어디에
//   붙였는지는 그쪽만 알기 때문이다. 그래서 한 단계 내려가 **번호대**를 쫓는다 —
//   "이 번호대는 언제 누구에게 어느 현장 건으로 나갔나" 까지가 우리가 답할 수 있는
//   전부이고, KC 사후관리가 묻는 것도 거기까지다.
//
//   사용보고는 수량만 받는다. 낱장을 특정할 수 없으니 개체 상태는 안 건드리고,
//   합이 발급 수량과 맞는지만 본다. 안 맞으면 몇 장이 행방불명인지 바로 드러난다.
export function BlockTrace({ block: b, showToast, onDone, onClose }) {
  const [탭, set탭] = useState(b.인계처 ? "보고" : "인계");
  const [h, setH] = useState({
    인계처: b.인계처 || "", 인계일: b.인계일 || 오늘(),
    현장: b.현장 || "", 발주참조: b.발주참조 || "",
  });
  const [r, setR] = useState({
    부착: b.보고_부착 ?? "", 폐기: b.보고_폐기 ?? "", 반납: b.보고_반납 ?? "",
    보고일: b.보고일 || 오늘(),
  });
  const [busy, setBusy] = useState(false);

  const 보내기 = async (path, body, 확인) => {
    if (확인 && !window.confirm(확인)) return;
    setBusy(true);
    try {
      const res = await api(path, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      showToast(res.메시지 || "저장됨");
      onDone();
    } catch (e) { showToast(errText(e)); } finally { setBusy(false); }
  };

  const 인계저장 = () => {
    if (!h.인계처.trim()) { showToast("인계처를 적으세요 — 이게 비면 나중에 번호를 들고 와도 아무것도 못 찾습니다"); return; }
    보내기(`/serials/blocks/${b.id}/handover`, h,
           `${b.범위}\n${b.개체수}장을 “${h.인계처.trim()}” 로 넘긴 것으로 기록합니다.\n\n`
           + "이 뭉치의 개체는 '인계' 상태가 되고, 낱장 추적은 여기서 끝납니다. 계속할까요?");
  };
  const 인계취소 = () => 보내기(`/serials/blocks/${b.id}/handover/cancel`, {},
                                "인계 기록을 지우고 개체를 '발급' 으로 되돌립니다. 계속할까요?");
  const 보고저장 = () => {
    const n = (v) => (v === "" ? 0 : parseInt(v, 10) || 0);
    보내기(`/serials/blocks/${b.id}/report`,
           { 부착: n(r.부착), 폐기: n(r.폐기), 반납: n(r.반납), 보고일: r.보고일 });
  };

  const 합 = ["부착", "폐기", "반납"].reduce((a, k) => a + (parseInt(r[k], 10) || 0), 0);
  const 남 = (b.개체수 || 0) - 합;

  return (
    <tr className="sr-trace">
      <td colSpan={9}>
        <div className="sr-trace-box">
          <div className="sr-trace-h">
            <b className="mono">{b.범위}</b>
            <span className="muted">{b.명의} · {b.모델명} · {b.개체수}장</span>
            <div className="dk-spacer" />
            <div className="corp-tabs sr-trace-tabs">
              <button className={탭 === "인계" ? "active" : ""} onClick={() => set탭("인계")}>인계</button>
              <button className={탭 === "보고" ? "active" : ""} onClick={() => set탭("보고")}
                      disabled={!b.인계처}>사용보고</button>
            </div>
            <button className="btn-sm" onClick={onClose}>닫기</button>
          </div>

          {탭 === "인계" ? (
            <>
              <div className="sr-form">
                <label>인계처</label>
                <input value={h.인계처} placeholder="스티커 뭉치를 받은 곳 (하도 업체·사내 부서)"
                       onChange={e => setH({ ...h, 인계처: e.target.value })} />
                <label>인계일</label>
                <input type="date" value={h.인계일} max={오늘()}
                       onChange={e => setH({ ...h, 인계일: e.target.value })} />
                <label>현장</label>
                <input value={h.현장} placeholder="어느 발주·사업 건으로 나가는지 (예: 2026년 일산 BIT)"
                       onChange={e => setH({ ...h, 현장: e.target.value })} />
                <label>발주참조</label>
                <input value={h.발주참조} placeholder="발주번호·계약건명 (선택)"
                       onChange={e => setH({ ...h, 발주참조: e.target.value })} />
              </div>
              <div className="sr-actions">
                <button className="btn primary" disabled={busy} onClick={인계저장}>
                  {b.인계처 ? "인계 내용 고치기" : "인계 기록"}
                </button>
                {b.인계처 && (
                  <button className="btn-sm warn" disabled={busy} onClick={인계취소}>인계 취소</button>
                )}
                <span className="dp-hint">
                  한 뭉치는 <b>발주 건 하나</b>만 담을 것. 넉넉히 100장을 한 번에 주면
                  그 번호대가 여러 현장에 섞여 나중에 갈라낼 수 없음
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="sr-form sr-form-4">
                <label>부착</label>
                <input type="number" min="0" value={r.부착}
                       onChange={e => setR({ ...r, 부착: e.target.value })} />
                <label>불량 폐기</label>
                <input type="number" min="0" value={r.폐기}
                       onChange={e => setR({ ...r, 폐기: e.target.value })} />
                <label>미사용 반납</label>
                <input type="number" min="0" value={r.반납}
                       onChange={e => setR({ ...r, 반납: e.target.value })} />
                <label>보고일</label>
                <input type="date" value={r.보고일}
                       onChange={e => setR({ ...r, 보고일: e.target.value })} />
              </div>
              <div className="sr-actions">
                <button className="btn primary" disabled={busy} onClick={보고저장}>사용보고 저장</button>
                <span className={"dp-hint" + (남 < 0 ? " sr-owed" : "")}>
                  {합}/{b.개체수}장
                  {남 > 0 ? ` · ${남}장은 아직 행방이 안 잡힘`
                    : 남 < 0 ? " · 발급 수량보다 많음" : " · 수량 일치"}
                </span>
              </div>
              <div className="dp-hint">
                반납분은 되돌려 쓰지 않는 편이 나음 — 다음 건에 섞어 쓰는 순간
                “번호대 = 발주 건” 이 깨져 추적이 무의미해짐
              </div>
            </>
          )}
        </div>
      </td>
    </tr>
  );
}
