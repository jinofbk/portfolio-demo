import { LoadError, useLoadError } from "../ui/load-error.jsx";
import React, { useState, useEffect, useCallback } from "react";
import { api, loadFail } from "../lib/api.js";
import { 법인목록 } from "../lib/consts.js";

export function MaterialsPage({ showToast }) {
  const { loadError, failLoad, clearLoadError, attempt, retryLoad } = useLoadError();
  const [data, setData] = useState(null);
  const [group, setGroup] = useState("");
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState(null);   // null | {} (신규) | material행
  const load = useCallback(() => {
    clearLoadError();
    const p = new URLSearchParams();
    if (group) p.set("품목군", group);
    if (q) p.set("q", q);
    api(`/materials?${p}`).then(setData).catch(failLoad);
  }, [group, q, attempt]);
  useEffect(() => { load(); }, [load]);

  if (loadError) return <LoadError message={loadError} onRetry={retryLoad} />;
  if (!data) return <div className="materials-page"><div className="loading">불러오는 중…</div></div>;

  const over = data.items.filter(i => i.계산서상태 === "1년초과").length;
  const nodate = data.items.filter(i => i.계산서상태 === "일자없음").length;
  // 품목군별 그룹
  const byGroup = {};
  data.items.forEach(i => { (byGroup[i.품목군 || "(미지정)"] = byGroup[i.품목군 || "(미지정)"] || []).push(i); });

  return (
    <div className="materials-page">
      <div className="renewal-head">
        <span className="summary">
          {data.total}건
          {over > 0 && <span className="sum-chip over">계산서 1년초과 {over}</span>}
          {nodate > 0 && <span className="sum-chip miss">일자없음 {nodate}</span>}
          <span className="dp-hint" style={{ marginLeft: 8 }}>갱신 제출엔 최근 1년 세금계산서 필요</span>
        </span>
        <div className="filter">
          <input type="text" placeholder="품명·거래처 검색" value={q}
                 onChange={e => setQ(e.target.value)} style={{ width: 160 }} />
          <button className="dk-btn sm" onClick={() => setEditing({})}>+ 자재 추가</button>
        </div>
      </div>
      <div className="corp-tabs" style={{ marginBottom: 14 }}>
        <button className={group === "" ? "active" : ""} onClick={() => setGroup("")}>전체</button>
        {data.품목군목록.map(g => (
          <button key={g} className={group === g ? "active" : ""} onClick={() => setGroup(g)}>{g}</button>
        ))}
      </div>

      {Object.entries(byGroup).map(([g, items]) => (
        <div key={g} className="mat-group">
          <div className="mat-group-title">{g} <span className="muted">({items.length})</span></div>
          <table className="dp-table mat-table">
            <thead><tr>
              <th style={{ width: "22%" }}>품명</th><th style={{ width: "20%" }}>거래처</th>
              <th style={{ width: "14%" }}>사업자번호</th><th style={{ width: "11%" }}>계산서일자</th>
              <th style={{ width: "9%" }}>상태</th><th style={{ width: "7%" }}>첨부</th>
              <th style={{ width: "17%" }}>비고</th><th></th>
            </tr></thead>
            <tbody>
              {items.map(m => (
                <tr key={m.id} className={m.계산서상태 === "1년초과" ? "mat-over" : ""}>
                  <td>{m.품명}</td><td>{m.거래처 || "—"}</td><td>{m.사업자번호 || "—"}</td>
                  <td>{m.계산서일자 || "—"}</td>
                  <td><span className={"mat-st " + (m.계산서상태 === "유효" ? "ok" : m.계산서상태 === "1년초과" ? "over" : "none")}>{m.계산서상태}</span></td>
                  <td>{m.첨부수 > 0 ? `${m.첨부수}개` : "—"}</td>
                  <td className="muted" title={m.비고 || ""}>{(m.비고 || "").slice(0, 22)}</td>
                  <td><button className="btn-sm" onClick={() => setEditing(m)}>편집</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      {editing !== null && (
        <MaterialModal mat={editing} groups={data.품목군목록} showToast={showToast}
                       onClose={() => setEditing(null)}
                       onSaved={() => { setEditing(null); load(); }} />
      )}
    </div>
  );
}

function MaterialModal({ mat, groups, onClose, onSaved, showToast }) {
  const isNew = !mat.id;
  const [form, setForm] = useState({
    법인: mat.법인 || "일산", 품목군: mat.품목군 || "", 품명: mat.품명 || "",
    거래처: mat.거래처 || "", 사업자번호: mat.사업자번호 || "",
    계산서일자: mat.계산서일자 || "", 비고: mat.비고 || "",
  });
  const [files, setFiles] = useState([]);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const loadFiles = () => {
    if (!mat.id) return;
    api(`/materials/${mat.id}/files`).then(d => setFiles(d.items)).catch(loadFail("첨부 파일 목록"));
  };
  useEffect(loadFiles, [mat.id]);
  useEffect(() => {
    const onKey = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const save = async () => {
    if (!form.품명) { showToast("품명 필수"); return; }
    const body = {}; Object.entries(form).forEach(([k, v]) => body[k] = v === "" ? null : v);
    try {
      await api(isNew ? "/materials" : `/materials/${mat.id}`, {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
      });
      showToast(isNew ? "추가됨" : "저장됨"); onSaved();
    } catch (e) { showToast("실패: " + e.message); }
  };
  const remove = async () => {
    if (!confirm(`"${mat.품명}" 삭제?`)) return;
    try { await api(`/materials/${mat.id}`, { method: "DELETE" }); showToast("삭제됨"); onSaved(); }
    catch (e) { showToast("실패: " + e.message); }
  };
  const upload = async (fileList) => {
    for (const f of fileList) {
      const fd = new FormData(); fd.append("file", f);
      try { await api(`/materials/${mat.id}/files`, { method: "POST", body: fd }); }
      catch (e) { showToast("업로드 실패: " + e.message); }
    }
    showToast("첨부 완료"); loadFiles();
  };
  const delFile = async (fid) => {
    if (!confirm("첨부 삭제?")) return;
    try { await api(`/material_files/${fid}`, { method: "DELETE" }); loadFiles(); }
    catch (e) { showToast("실패: " + e.message); }
  };

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal modal-sm" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>{isNew ? "원부자재 추가" : `${mat.품명} 편집`}</h2>
        <div className="form-grid" style={{ marginTop: 10 }}>
          <label>법인</label>
          <select value={form.법인} onChange={e => set("법인", e.target.value)}>
            {법인목록.map(b => <option key={b}>{b}</option>)}
          </select>
          <label>품목군</label>
          <input list="mat-groups" value={form.품목군} onChange={e => set("품목군", e.target.value)}
                 placeholder="경쟁제품명 (예: 표식장비)" />
          <datalist id="mat-groups">{groups.map(g => <option key={g} value={g} />)}</datalist>
          <label>품명 *</label>
          <input className="wide-input" value={form.품명} onChange={e => set("품명", e.target.value)} />
          <label>거래처</label>
          <input value={form.거래처} onChange={e => set("거래처", e.target.value)} />
          <label>사업자번호</label>
          <input value={form.사업자번호} onChange={e => set("사업자번호", e.target.value)} />
          <label>계산서일자</label>
          <input type="date" value={form.계산서일자} onChange={e => set("계산서일자", e.target.value)} />
          <label>비고</label>
          <textarea className="wide-input" rows={2} value={form.비고} onChange={e => set("비고", e.target.value)} />
        </div>

        {!isNew && (
          <div className="modal-section" style={{ marginTop: 10 }}>
            <h3>세금계산서 첨부 ({files.length})</h3>
            {files.map(f => (
              <div key={f.id} className="mat-file">
                <a href={`/material_files/${f.id}`} target="_blank" rel="noreferrer">{f.original_name}</a>
                <button className="dp-del" onClick={() => delFile(f.id)}>×</button>
              </div>
            ))}
            <label className="photo-upload">
              + 파일 추가 (PDF/이미지)
              <input type="file" accept="application/pdf,image/*" multiple
                     onChange={e => { if (e.target.files.length) { upload(e.target.files); e.target.value = ""; } }} />
            </label>
          </div>
        )}

        <div className="modal-actions">
          {!isNew && <button className="btn danger" onClick={remove}>삭제</button>}
          <button className="btn" onClick={onClose}>취소</button>
          <button className="btn primary" onClick={save}>{isNew ? "추가" : "저장"}</button>
        </div>
      </div>
    </div>
  );
}
