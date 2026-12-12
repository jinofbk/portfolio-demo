import { LoadError, useLoadError } from "../ui/load-error.jsx";
import React, { useState, useEffect, useCallback } from "react";
import { api, errText } from "../lib/api.js";
import { fmtRemain } from "../lib/format.js";
import { useTopOnOpen } from "../lib/hooks.js";
import { AuditEntry } from "./history.jsx";
import { JiksaengCoverageSection, JiksaengView } from "./jiksaeng.jsx";
import { ChipRow, FormGrid } from "../ui/bits.jsx";

// 빈 polished 필드
const EMPTY_FORM = {
  법인: "파주",
  유형: "교정",
  관리번호: "",
  대분류: "",
  소분류: "",
  대상명: "",
  식별번호: "",
  모델_규격: "",
  용도: "",
  발급_교정기관: "",
  시작일: "",
  만료일: "",
  상시유효: false,
  증빙_성적서번호: "",
  비고: "",
  비고2: "",
  사용상태: "",
  구입년도: "",
  제품군: "",
};

// ──────────────────────────────────────────────────────────
// 상세 모달
// ──────────────────────────────────────────────────────────

export function EquipmentModal({ id, depth, onClose, onUpdated, onDeleted, onJump, onOpenDoc, onCreate, showToast, statusKey }) {
  const { loadError, failLoad, clearLoadError, attempt, retryLoad } = useLoadError();

  const topRef = useTopOnOpen(id);      // 다른 설비로 갈아 열면 다시 맨 위로
  const [data, setData] = useState(null);
  const [jikCov, setJikCov] = useState(null);    // 직생확인 행 전용
  const [edit, setEdit] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [hoverImg, setHoverImg] = useState(null);
  const [showSuspect, setShowSuspect] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const load = useCallback(async (keepEdit) => {
    setLoading(true); clearLoadError();
    try {
      const d = await api(`/equipments/${id}`);
      setData(d);
      if (keepEdit !== true) setEdit({});   // 사진 작업 후 재조회 시엔 편집 내용 유지
      // 직생확인 유형이면 coverage 추가 호출
      if (d.equipment.유형 === "직생확인") {
        try {
          const cov = await api(`/equipments/${id}/jiksaeng_coverage`);
          setJikCov(cov);
        } catch (e) {
          setJikCov(null);
        }
      } else {
        setJikCov(null);
      }
    } catch (e) { failLoad(e); }
    finally { setLoading(false); }
  }, [id, attempt]);

  useEffect(() => { load(); }, [load]);

  const setField = (k, v) => setEdit(e => ({ ...e, [k]: v }));
  const hasChanges = Object.keys(edit).length > 0;

  const save = async () => {
    if (!hasChanges) return;
    setSaving(true);
    try {
      await api(`/equipments/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(edit),
      });
      onUpdated();
      onClose();   // 저장하면 바로 닫기
    } catch (e) { showToast("저장 실패: " + e.message); }
    finally { setSaving(false); }
  };

  const remove = async () => {
    if (!confirm(`정말 "${data.equipment.대상명}" 을 삭제할까요?
목록에서 사라집니다. 되살리려면 이력 화면 맨 위 "지운 설비"에서 되살리기를 누릅니다.`)) return;
    try {
      await api(`/equipments/${id}`, { method: "DELETE" });
      onDeleted();
    } catch (e) { showToast("삭제 실패: " + e.message); }
  };

  const uploadPhoto = async (file, isPrimary) => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("is_primary", isPrimary ? "true" : "false");
    try {
      await api(`/equipments/${id}/photos`, { method: "POST", body: fd });
      showToast("사진 업로드 완료");
      await load(true);
    } catch (e) { showToast("업로드 실패: " + e.message); }
  };

  // 여러 파일 순차 업로드 (파일선택 multiple·드롭·붙여넣기 공용)
  const uploadFiles = async (fileList) => {
    const files = [...fileList].filter(f => f.type.startsWith("image/"));
    if (!files.length) { showToast("이미지 파일이 없습니다"); return; }
    let first = data.photos.length === 0;
    for (const f of files) {
      await uploadPhoto(f, first);
      first = false;
    }
    if (files.length > 1) showToast(`${files.length}장 업로드 완료`);
  };

  // 클립보드 붙여넣기 (Ctrl+V) — 스크린샷·복사한 이미지
  useEffect(() => {
    const onPaste = (e) => {
      const imgs = [...(e.clipboardData?.items || [])]
        .filter(it => it.type.startsWith("image/"))
        .map(it => it.getAsFile()).filter(Boolean);
      if (imgs.length) { e.preventDefault(); uploadFiles(imgs); }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [data]);

  const deletePhoto = async (photoId) => {
    if (!confirm("사진 삭제?")) return;
    try {
      await api(`/photos/${photoId}`, { method: "DELETE" });
      showToast("사진 삭제됨");
      await load(true);
    } catch (e) { showToast("삭제 실패: " + e.message); }
  };

  const uploadCerts = async (fileList) => {
    for (const f of [...fileList]) {
      const fd = new FormData();
      fd.append("file", f);
      try { await api(`/equipments/${id}/files`, { method: "POST", body: fd }); }
      catch (e) { showToast("업로드 실패: " + e.message); break; }
    }
    showToast("성적서 업로드 완료");
    await load(true);
  };

  const deleteCert = async (fid) => {
    if (!confirm("성적서 파일 삭제?")) return;
    try {
      await api(`/equipment_files/${fid}`, { method: "DELETE" });
      showToast("성적서 삭제됨");
      await load(true);
    } catch (e) { showToast("삭제 실패: " + e.message); }
  };

  const setPrimaryPhoto = async (photoId) => {
    try {
      await api(`/photos/${photoId}`, {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_primary: true }),
      });
      showToast("대표 사진 변경");
      await load(true);
    } catch (e) { showToast("실패: " + e.message); }
  };

  const editCaption = async (photoId, cur) => {
    const c = prompt("사진 설명(캡션)", cur || "");
    if (c === null) return;
    try {
      await api(`/photos/${photoId}`, {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ caption: c }),
      });
      showToast("캡션 저장");
      await load(true);
    } catch (e) { showToast("실패: " + e.message); }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") { onClose(); }
      else if ((e.metaKey || e.ctrlKey) && (e.key === "s" || e.key === "S")) { e.preventDefault(); save(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, save]);

  if (loading || loadError) {
    return (
      <div className="modal-bg" onClick={onClose}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          {loadError ? <LoadError message={loadError} onRetry={retryLoad} onClose={onClose} /> : <div className="loading">불러오는 중…</div>}
        </div>
      </div>
    );
  }
  if (!data) return null;

  const eq = data.equipment;
  const val = (k) => edit[k] !== undefined ? edit[k] : eq[k];

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className={"modal" + (depth > 1 ? " has-back" : "")} ref={topRef} onClick={e => e.stopPropagation()}>
        {depth > 1 && (
          <button className="modal-back" onClick={onClose} title="이전 화면으로">← 이전</button>
        )}
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>{eq.대상명}</h2>
        <div className="id-line">
          {eq.관리번호 && <b className="id-mgmt">{eq.관리번호}</b>}
          {eq.관리번호 ? " · " : ""}
          {eq.식별번호 || "(식별번호 없음)"}{eq.모델_규격 ? ` · ${eq.모델_규격}` : ""}
          <span className={`card-status ${statusKey(eq.상태)}`}
                data-status={eq.상태}
                style={{ marginLeft: 10 }}>
            {eq.상태}
            {eq.잔여일 != null && ` · ${fmtRemain(eq.잔여일)}`}
          </span>
        </div>

        {/* 사진 — 드래그&드롭/붙여넣기 업로드 지원 */}
        <div className={"modal-section photo-dropzone" + (dragOver ? " dragover" : "")}
             onDragOver={e => { e.preventDefault(); setDragOver(true); }}
             onDragLeave={e => { if (!e.currentTarget.contains(e.relatedTarget)) setDragOver(false); }}
             onDrop={e => { e.preventDefault(); setDragOver(false); uploadFiles(e.dataTransfer.files); }}>
          <h3>사진 ({data.photos.length})</h3>
          {dragOver && <div className="drop-hint">여기에 놓으면 업로드됩니다</div>}
          {data.photos.length > 0 ? (
            <div className="photo-list">
              {data.photos.map(p => (
                <div key={p.id} className={"photo " + (p.is_primary ? "primary" : "")}>
                  <img src={`/photos/${p.id}?w=240`} loading="lazy"
                       onClick={() => setLightbox(`/photos/${p.id}`)}
                       onMouseEnter={() => setHoverImg(`/photos/${p.id}?w=640`)}
                       onMouseLeave={() => setHoverImg(null)}
                       alt={p.caption || ""} />
                  <span className="photo-zoom" onClick={() => setLightbox(`/photos/${p.id}`)} aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8.5" cy="8.5" r="5.5"/><line x1="13" y1="13" x2="18" y2="18"/><line x1="8.5" y1="6" x2="8.5" y2="11"/><line x1="6" y1="8.5" x2="11" y2="8.5"/></svg>
                    확대
                  </span>
                  {p.is_primary === 1
                    ? <span className="badge">대표</span>
                    : <button className="photo-setprimary" title="대표 사진으로 지정"
                              onClick={() => setPrimaryPhoto(p.id)}>대표지정</button>}
                  <button className="photo-capbtn" title="캡션 편집"
                          onClick={() => editCaption(p.id, p.caption)}>✎</button>
                  <button className="del" onClick={() => deletePhoto(p.id)}>×</button>
                  {p.caption && <span className="photo-caption" title={p.caption}>{p.caption}</span>}
                </div>
              ))}
            </div>
          ) : (
            <div className="photo-empty">사진 없음</div>
          )}
          <label className="photo-upload">
            + 사진 추가
            <input type="file" accept="image/*" multiple
                   onChange={e => { if (e.target.files.length) { uploadFiles(e.target.files); e.target.value = ""; } }} />
          </label>
          <span className="photo-upload-hint">
            <span className="hint-pc">사진을 끌어다 놓거나 Ctrl+V 붙여넣기로도 추가됩니다 (여러 장 가능)</span>
            <span className="hint-mobile">버튼을 누르면 카메라·앨범에서 고를 수 있습니다 (여러 장 가능)</span>
          </span>
        </div>

        {/* 성적서 파일 (교정성적서 PDF 등) — 폰 상세에서도 같은 목록이 열린다 */}
        <div className="modal-section">
          <h3>성적서 파일 ({(data.certs || []).length}){eq.증빙_성적서번호 ? ` · ${eq.증빙_성적서번호}` : ""}</h3>
          {(data.certs || []).map(f => (
            <div key={f.id} className="mat-file">
              <a href={`/equipment_files/${f.id}`} target="_blank" rel="noreferrer">{f.original_name}</a>
              <button className="dp-del" onClick={() => deleteCert(f.id)}>×</button>
            </div>
          ))}
          <label className="photo-upload">
            + 성적서 추가 (PDF/이미지)
            <input type="file" accept="application/pdf,image/*" multiple
                   onChange={e => { if (e.target.files.length) { uploadCerts(e.target.files); e.target.value = ""; } }} />
          </label>
        </div>

        {/* 직생 매칭 (역방향 — 설비명 → 어느 직생에) */}
        <div className="modal-section">
          <h3>직접생산 품목 매칭 ({data.직생매칭.length})</h3>
          {data.직생매칭.length > 0 ? (
            <div className="match-chips">
              {data.직생매칭.map((m, i) => {
                const owned = m.보유직생설비 || [];
                if (owned.length > 0) {
                  return (
                    <button key={i} className="chip owned"
                            title={"우리 회사 보유: " + owned.map(o => `#${o.id} ${o.대상명}`).join(", ")}
                            onClick={() => onJump && onJump(owned[0].id)}>
                      <span className="num">#{m.경쟁제품번호}</span>
                      {m.분류명}
                      <span className="mark">✓ 보유 {owned.length}</span>
                    </button>
                  );
                }
                return (
                  <span key={i} className="chip" title={m.세부제품.join(", ")}>
                    <span className="num">#{m.경쟁제품번호}</span>
                    {m.분류명}
                  </span>
                );
              })}
            </div>
          ) : (
            <div className="match-empty">매칭되는 직접생산 품목 없음 (대상명 → 생산시설상세 자동 매칭)</div>
          )}
        </div>

        {/* 직생확인 행 전용 — 필요 교정장비 추적 */}
        {jikCov && jikCov.matches.length > 0 && (
          <JiksaengCoverageSection
            jikCov={jikCov}
            showSuspect={showSuspect}
            setShowSuspect={setShowSuspect}
            onJump={(eid) => onJump && onJump(eid)}
            onOpenDoc={(itemId) => onOpenDoc && onOpenDoc(itemId)}
            reload={load}
            showToast={showToast}
            jikName={eq.대상명}
            onCreate={onCreate}
          />
        )}

        {/* 정보 + 편집 */}
        <div className="modal-section">
          <h3>정보 / 편집</h3>
          <FormGrid values={{...eq, ...edit}} onChange={setField} />
        </div>

        {/* 변경 이력 */}
        <EquipmentAuditSection id={id} />

        <div className="modal-actions">
          <button className="btn danger" onClick={remove}>삭제</button>
          <button className="btn" onClick={onClose}>닫기</button>
          <button className="btn primary" onClick={save}
                  disabled={!hasChanges || saving}>
            {saving ? "저장 중…" : hasChanges ? `저장 (${Object.keys(edit).length})` : "변경 없음"}
          </button>
        </div>
      </div>
      {lightbox && (
        <div className="lightbox-bg"
             onClick={(e) => { e.stopPropagation(); setLightbox(null); }}>
          <img src={lightbox} alt="확대" />
        </div>
      )}
      {hoverImg && !lightbox && (
        <div className="hover-preview">
          <img src={hoverImg} alt="미리보기" />
        </div>
      )}
    </div>
  );
}

// 설비 상세 모달의 접이식 변경 이력 (설비 본체 + 사진)
function EquipmentAuditSection({ id }) {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");
  useEffect(() => { setData(null); setErr(""); setOpen(false); }, [id]);   // 모달 내 설비 점프 시 초기화
  useEffect(() => {
    if (open && !data && !err) {
      api(`/audit?equipment_id=${id}&limit=100`)
        .then(setData)
        .catch(e => setErr(errText(e)));
    }
  }, [open, data, err, id]);
  return (
    <div className="modal-section">
      <h3 className="audit-toggle" onClick={() => setOpen(o => !o)} style={{ cursor: "pointer" }}>
        변경 이력 {open ? "▾" : "▸"}
        {data && <span className="small muted"> {data.total}건</span>}
      </h3>
      {open && (
        err ? <div className="match-empty">불러오기 실패: {err}</div> :
        !data ? <div className="loading small">불러오는 중…</div> :
        data.items.length === 0 ? <div className="match-empty">기록된 이력 없음</div> : (
          <div className="audit-list in-modal">
            {data.items.map(e => <AuditEntry key={e.id} e={e} showTarget={false} />)}
          </div>
        )
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// 신규 등록 모달
// ──────────────────────────────────────────────────────────

export function CreateModal({ onClose, onCreated, showToast, initial }) {
  const topRef = useTopOnOpen(0);
  const [form, setForm] = useState({ ...EMPTY_FORM, ...(initial || {}) });
  const [saving, setSaving] = useState(false);
  const [pending, setPending] = useState([]);   // 등록 후 업로드할 사진 File[]
  const [dragOver, setDragOver] = useState(false);

  const setField = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const addFiles = (fileList) => {
    const files = [...fileList].filter(f => f.type.startsWith("image/"));
    if (!files.length) { showToast("이미지 파일이 없습니다"); return; }
    setPending(p => [...p, ...files]);
  };
  const removePending = (idx) => setPending(p => p.filter((_, i) => i !== idx));

  // 붙여넣기(Ctrl+V)로도 첨부
  useEffect(() => {
    const onPaste = (e) => {
      const imgs = [...(e.clipboardData?.items || [])]
        .filter(it => it.type.startsWith("image/"))
        .map(it => it.getAsFile()).filter(Boolean);
      if (imgs.length) { e.preventDefault(); addFiles(imgs); }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, []);

  const submit = async () => {
    if (!form.대상명) { showToast("대상명 필수"); return; }
    setSaving(true);
    try {
      // null/"" 정리
      const body = {};
      Object.entries(form).forEach(([k, v]) => {
        body[k] = v === "" ? null : v;
      });
      const created = await api(`/equipments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      // 첨부해둔 사진 업로드 (첫 장 = 대표)
      for (let i = 0; i < pending.length; i++) {
        const fd = new FormData();
        fd.append("file", pending[i]);
        fd.append("is_primary", i === 0 ? "true" : "false");
        try {
          await api(`/equipments/${created.id}/photos`, { method: "POST", body: fd });
        } catch (e) { showToast(`사진 ${i + 1}장째 업로드 실패: ` + e.message); }
      }
      if (pending.length) showToast(`사진 ${pending.length}장 업로드 완료`);
      onCreated();
    } catch (e) { showToast("등록 실패: " + e.message); }
    finally { setSaving(false); }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") { onClose(); }
      else if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && form.대상명) { e.preventDefault(); submit(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, submit, form.대상명]);

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" ref={topRef} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>신규 등록</h2>
        <div className="id-line">필수: 법인 · 유형 · 대상명</div>
        <div className="modal-section">
          <FormGrid values={form} onChange={setField} />
        </div>

        {/* 사진 첨부 — 등록 완료 시 함께 업로드 */}
        <div className={"modal-section photo-dropzone" + (dragOver ? " dragover" : "")}
             onDragOver={e => { e.preventDefault(); setDragOver(true); }}
             onDragLeave={e => { if (!e.currentTarget.contains(e.relatedTarget)) setDragOver(false); }}
             onDrop={e => { e.preventDefault(); setDragOver(false); addFiles(e.dataTransfer.files); }}>
          <h3>사진 첨부 ({pending.length})</h3>
          {dragOver && <div className="drop-hint">여기에 놓으면 첨부됩니다</div>}
          {pending.length > 0 && (
            <div className="pending-photos">
              {pending.map((f, i) => (
                <div key={i} className="pending-photo">
                  <img src={URL.createObjectURL(f)} alt={f.name} />
                  {i === 0 && <span className="badge">대표</span>}
                  <button className="del" onClick={() => removePending(i)}>×</button>
                </div>
              ))}
            </div>
          )}
          <label className="photo-upload">
            + 사진 선택
            <input type="file" accept="image/*" multiple
                   onChange={e => { if (e.target.files.length) { addFiles(e.target.files); e.target.value = ""; } }} />
          </label>
          <span className="photo-upload-hint">
            <span className="hint-pc">끌어다 놓거나 Ctrl+V로도 첨부 — 등록 버튼 누르면 함께 업로드됩니다</span>
            <span className="hint-mobile">등록 버튼을 누르면 함께 업로드됩니다</span>
          </span>
        </div>

        <div className="modal-actions">
          {!form.대상명 && <span className="action-hint">대상명을 입력해야 등록됩니다</span>}
          <button className="btn" onClick={onClose}>취소</button>
          <button className="btn primary" onClick={submit} disabled={saving || !form.대상명}>
            {saving ? "등록 중…" : "등록"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// 재교정 차트 — 갱신 필요 직생 ↔ 재교정 필요 설비 매트릭스
// ──────────────────────────────────────────────────────────

export function RecalibrationChart({ onSelectEquipment, statusKey, showToast }) {
  const { loadError, failLoad, clearLoadError, attempt, retryLoad } = useLoadError();

  const [data, setData] = useState(null);
  const [view, setView] = useState("equipment"); // "equipment" | "jiksaeng"
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    clearLoadError();
    api(`/recalibration_chart`)
      .then(setData)
      .catch(failLoad)
      .finally(() => setLoading(false));
  }, [attempt]);

  if (loadError) return <LoadError message={loadError} onRetry={retryLoad} />;
  if (loading || !data) return <div className="recal-page"><div className="loading">매트릭스 계산 중…</div></div>;

  const isEmpty = data.total_recal_equipments === 0;

  return (
    <div className="recal-page">
      <div className="recal-head">
        <h2>재교정 우선순위 차트</h2>
        <span className="impact">
          재교정 필요 설비 <b>{data.total_recal_equipments}</b>대 →
          영향받는 직접생산 <b>{data.total_affected_jiksaeng}</b>건
        </span>
      </div>

      {isEmpty ? (
        <div className="recal-empty">
          모든 직접생산 품목의 교정 장비가 갱신일 이후까지 유효합니다.
        </div>
      ) : (
        <>
          <div className="recal-tabs">
            <button className={view === "equipment" ? "active" : ""}
                    onClick={() => setView("equipment")}>
              설비별 (1대 = N건 살림)
            </button>
            <button className={view === "jiksaeng" ? "active" : ""}
                    onClick={() => setView("jiksaeng")}>
              직접생산 품목별 (갱신 임박순)
            </button>
          </div>

          {view === "equipment" ? (
            <EquipmentView rows={data.by_equipment} onSelect={onSelectEquipment} statusKey={statusKey} />
          ) : (
            <JiksaengView rows={data.by_jiksaeng} onSelect={onSelectEquipment} statusKey={statusKey} />
          )}
        </>
      )}
    </div>
  );
}

function EquipmentView({ rows, onSelect, statusKey }) {
  return (
    <table className="recal-table">
      <thead>
        <tr>
          <th style={{ width: "4%" }}>#</th>
          <th style={{ width: "22%" }}>교정 장비</th>
          <th style={{ width: "12%" }}>교정 만료일</th>
          <th style={{ width: "8%" }}>영향 직접생산 수</th>
          <th>영향받는 직접생산 (가장 임박순)</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((eq, idx) => (
          <tr key={eq.id}>
            <td>
              <span className={"recal-rank " + (idx < 3 ? "top" : "")}>{idx + 1}</span>
            </td>
            <td>
              <div className="recal-eq-name" onClick={() => onSelect(eq.id)}>
                {eq.대상명}
              </div>
              <div className="recal-eq-meta">
                {eq.법인}
                {eq.식별번호 && ` · ${eq.식별번호}`}
                {eq.모델_규격 && ` · ${eq.모델_규격}`}
              </div>
            </td>
            <td>
              <div>{eq.만료일 || "—"}</div>
              <div className="recal-eq-meta">
                <span className={`card-status ${statusKey(eq.상태)}`} data-status={eq.상태}
                      style={{ fontSize: 10 }}>{eq.상태}</span>
              </div>
            </td>
            <td>
              <span className="recal-impact-num">{eq.impact_count}</span>
            </td>
            <td>
              <ChipRow items={eq.affected_jiksaeng} max={2} render={j => (
                <span key={j.jiksaeng_id} className="recal-jik-chip"
                      onClick={() => onSelect(j.jiksaeng_id)}
                      title={`갱신일 ${j.갱신일}`}>
                  <span className="법인">{j.법인}</span>
                  {j.대상명}
                  <span className={"dday " + (j.잔여일 < 90 ? "urgent" : "")}>
                    D{j.잔여일 >= 0 ? "-" : "+"}{Math.abs(j.잔여일)}
                  </span>
                </span>
              )} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
