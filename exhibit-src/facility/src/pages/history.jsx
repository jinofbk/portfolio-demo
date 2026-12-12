import React, { useState, useEffect } from "react";
import { api, errText } from "../lib/api.js";

// ──────────────────────────────────────────────────────────
// 원부자재 매입내역
// ──────────────────────────────────────────────────────────

// ──────────────────────────────────────────────────────────
// 변경 이력 (audit_log)
// ──────────────────────────────────────────────────────────

const AUDIT_ACTION_LABEL = { INSERT: "등록", UPDATE: "수정", DELETE: "삭제", RESTORE: "되살림", bulk_update: "일괄" };

/* 표 이름을 그대로 띄우면 `submission_docs` 같은 게 화면에 나온다 —
   쓰는 사람이 아는 말로 바꿔 준다. 빠진 것은 원래 이름 그대로 나온다. */
const AUDIT_TABLE_LABEL = {
  equipments: "설비", photos: "사진", materials: "원부자재", alias: "매칭설정",
  submission_docs: "제출서류", renewal_tasks: "갱신작업", label_specs: "라벨서식",
  serial_blocks: "시리얼블록", serial_units: "시리얼개체", shipments: "출고",
  users: "계정", settings: "설정",
};

function AuditDiff({ entry }) {
  const d = entry.diff;
  if (!d || typeof d !== "object") return null;
  if (entry.action === "UPDATE") {
    const rows = Object.entries(d).filter(([k]) => k !== "updated_at");
    return (
      <div className="audit-diff">
        {rows.map(([k, v]) => Array.isArray(v) ? (
          <div key={k} className="audit-change">
            <b>{k}</b>
            <span className="audit-old">{v[0] == null || v[0] === "" ? "—" : String(v[0])}</span>
            <span className="audit-arrow">→</span>
            <span className="audit-new">{v[1] == null || v[1] === "" ? "—" : String(v[1])}</span>
          </div>
        ) : (
          <div key={k} className="audit-change"><b>{k}</b> {String(v)}</div>
        ))}
      </div>
    );
  }
  // INSERT/일괄 등: 값 있는 필드만 요약
  const keep = Object.entries(d)
    .filter(([, v]) => v != null && v !== "" && typeof v !== "object")
    .slice(0, 8);
  if (!keep.length) return null;
  return (
    <div className="audit-diff">
      {keep.map(([k, v]) => (
        <span key={k} className="audit-kv"><b>{k}</b> {String(v)}</span>
      ))}
    </div>
  );
}

export function AuditEntry({ e, onSelectEquipment, showTarget }) {
  return (
    <div className="audit-row">
      <div className="audit-meta">
        <span className="audit-time">{e.changed_at}</span>
        <span className={"audit-action a-" + e.action}>{AUDIT_ACTION_LABEL[e.action] || e.action}</span>
        <span className="audit-table">{AUDIT_TABLE_LABEL[e.table_name] || e.table_name}</span>
        {showTarget && (
          e.equipment_id ? (
            <a className="audit-target" onClick={() => onSelectEquipment && onSelectEquipment(e.equipment_id)}>{e.대상}</a>
          ) : (
            <span className="audit-target plain">{e.대상}</span>
          )
        )}
        <span className="audit-user">{e.changed_by || "미기록"}</span>
      </div>
      <AuditDiff entry={e} />
    </div>
  );
}

/* 지운 설비 — 삭제는 목록에서 감추기만 하므로 여기서 되살린다 (관리자). 사진·성적서는 지울 때 안 건드려서 그대로 돌아온다 */
function DeletedEquipments({ isAdmin, onRestored }) {
  const [rows, setRows] = useState(null);
  const [열림, set열림] = useState(false);
  const [msg, setMsg] = useState("");
  const load = () => api("/deleted_equipments").then(d => setRows(d.items)).catch(e => setMsg(errText(e)));
  useEffect(() => { load(); }, []);
  const 되살리기 = async (r) => {
    if (!confirm(`"${r.대상명}" 을 되살릴까요? 목록에 다시 나옵니다.`)) return;
    try {
      await api(`/equipments/${r.id}/restore`, { method: "POST" });
      setMsg(`되살림: ${r.대상명}`); load(); onRestored && onRestored(r.id);
    } catch (e) { setMsg("실패: " + errText(e)); }
  };
  if (!rows || !rows.length) return msg ? <div className="summary">{msg}</div> : null;
  return (
    <div className="audit-list" style={{ marginBottom: 12 }}>
      <div className="audit-row">
        <div className="audit-meta">
          <a className="audit-target" onClick={() => set열림(v => !v)}>지운 설비 {rows.length}건 {열림 ? "▾" : "▸"}</a>
          {msg && <span className="audit-user">{msg}</span>}
        </div>
      </div>
      {열림 && rows.map(r => (
        <div className="audit-row" key={r.id}>
          <div className="audit-meta">
            <span className="audit-time">{r.deleted_at}</span>
            <span className="audit-action a-DELETE">삭제</span>
            <span className="audit-table">{r.법인} · {r.유형 === "직생확인" ? "직접생산확인" : r.유형}</span>
            <span className="audit-target plain">{r.대상명}{r.관리번호 ? ` (${r.관리번호})` : ""}</span>
            {isAdmin && <button className="dkr-gen" onClick={() => 되살리기(r)}>되살리기</button>}
          </div>
        </div>
      ))}
    </div>
  );
}

export function HistoryPage({ onSelectEquipment, isAdmin, onRestored }) {
  const LIMIT = 50;
  const [data, setData] = useState(null);
  const [flt, setFlt] = useState({ table_name: "", action: "", user: "", q: "" });
  const [글, set글] = useState("");
  // 글자 검색은 치는 동안 매번 부르지 않게 잠깐 기다렸다가
  useEffect(() => {
    const t = setTimeout(() => { setFlt(f => (f.q === 글.trim() ? f : { ...f, q: 글.trim() })); setPage(0); }, 350);
    return () => clearTimeout(t);
  }, [글]);
  const [page, setPage] = useState(0);
  const [err, setErr] = useState("");

  useEffect(() => {
    const p = new URLSearchParams();
    Object.entries(flt).forEach(([k, v]) => v && p.set(k, v));
    p.set("limit", String(LIMIT));
    p.set("offset", String(page * LIMIT));
    api(`/audit?${p}`).then(setData).catch(e => setErr(errText(e)));
  }, [flt, page]);

  const setF = (k, v) => { setFlt(f => ({ ...f, [k]: v })); setPage(0); };
  if (err) return <div className="materials-page"><div className="loading">불러오기 실패: {err}</div></div>;
  if (!data) return <div className="materials-page"><div className="loading">불러오는 중…</div></div>;
  const pages = Math.max(1, Math.ceil(data.total / LIMIT));

  return (
    <div className="materials-page history-page">
      <div className="renewal-head">
        <span className="summary">총 {data.total}건</span>
        <div className="filter">
          <input type="text" placeholder="설비명·관리번호·바뀐 값 검색" value={글}
                 onChange={e => set글(e.target.value)} style={{ width: 200 }} />
          <select value={flt.table_name} onChange={e => setF("table_name", e.target.value)}>
            <option value="">전체 대상</option>
            <option value="equipments">설비</option>
            <option value="photos">사진</option>
            <option value="materials">원부자재</option>
            <option value="alias">매칭설정</option>
          </select>
          <select value={flt.action} onChange={e => setF("action", e.target.value)}>
            <option value="">전체 동작</option>
            <option value="INSERT">등록</option>
            <option value="UPDATE">수정</option>
            <option value="DELETE">삭제</option>
            <option value="RESTORE">되살림</option>
          </select>
          <select value={flt.user} onChange={e => setF("user", e.target.value)}>
            <option value="">전체 사용자</option>
            {/* 사람 계정과 스크립트·일괄 정리 작업 이름이 한 목록에 섞여 있었다 — 나눠 보인다 */}
            {data.users.filter(u => (data.계정 || []).includes(u)).map(u => <option key={u} value={u}>{u}</option>)}
            {data.users.some(u => !(data.계정 || []).includes(u)) && (
              <optgroup label="자동 처리 (스크립트·일괄 작업)">
                {data.users.filter(u => !(data.계정 || []).includes(u)).map(u => <option key={u} value={u}>{u}</option>)}
              </optgroup>
            )}
          </select>
        </div>
      </div>
      <DeletedEquipments isAdmin={isAdmin} onRestored={onRestored} />
      <div className="audit-list">
        {data.items.length === 0 ? (
          <div className="empty" style={{ padding: 30 }}>이력 없음</div>
        ) : data.items.map(e => (
          <AuditEntry key={e.id} e={e} showTarget onSelectEquipment={onSelectEquipment} />
        ))}
      </div>
      {pages > 1 && (
        <div className="audit-pager">
          <button disabled={page === 0} onClick={() => setPage(p => p - 1)}>← 이전</button>
          <span>{page + 1} / {pages}</span>
          <button disabled={page >= pages - 1} onClick={() => setPage(p => p + 1)}>다음 →</button>
        </div>
      )}
    </div>
  );
}
