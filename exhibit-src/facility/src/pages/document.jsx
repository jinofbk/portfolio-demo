import { LoadError, useLoadError } from "../ui/load-error.jsx";
import React, { useState, useEffect } from "react";
import { api, loadFail } from "../lib/api.js";
import { useTopOnOpen } from "../lib/hooks.js";
import { EvidenceCards } from "../ui/bits.jsx";

// ──────────────────────────────────────────────────────────
// 공문서 모달 — 직생 확인기준 원본 정보 + 다운로드
// ──────────────────────────────────────────────────────────

export function DocumentModal({ itemId, onClose, showToast }) {
  const { loadError, failLoad, clearLoadError, attempt, retryLoad } = useLoadError();

  const topRef = useTopOnOpen(itemId);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true); clearLoadError();
    api(`/jiksaeng/items/${itemId}`)
      .then(setData)
      .catch(failLoad)
      .finally(() => setLoading(false));
  }, [itemId, attempt]);

  const dl = () => {
    if (!data?.원본문서) return;
    window.open(`/jiksaeng/source_doc/${itemId}`, "_blank");
  };
  const print = () => window.print();

  /* 관보 원본에서 이 품목이 실린 쪽만 오려 새 탭으로 — 거기서 바로 인쇄하면 된다.
     화면 인쇄물은 우리가 파싱해 다시 그린 것이라 '편집된 자료'로 보일 수 있는데,
     이건 고시 원본 쪽 그대로라 근거로 그냥 붙일 수 있다. */
  const 원문쪽 = data?.원문쪽 || null;
  const 원문열기 = () => window.open(`/jiksaeng/items/${itemId}/source_pdf`, "_blank");
  const 쪽표기 = 원문쪽
    ? (원문쪽.고시쪽 === 원문쪽.고시끝쪽
        ? `p.${원문쪽.고시쪽}`
        : `p.${원문쪽.고시쪽}~${원문쪽.고시끝쪽}`)
    : "";

  /* 인쇄하면 이 품목의 고시 내용만 나가야 한다.
     원본 hwpx 는 고시 전체 한 덩어리라 '해당 쪽'을 잘라낼 수가 없다 — 대신
     이 화면이 이미 그 품목의 확인기준만 담고 있으므로, 인쇄할 때 앱 껍데기
     (사이드 메뉴·머리띠·뒤에 깔린 화면)를 통째로 숨긴다. 그 신호를 <body> 에
     클래스로 걸어 둔다 — CSS 만으로는 '지금 이 모달이 떠 있다'를 알 수 없다. */
  useEffect(() => {
    document.body.classList.add("printing-doc");
    return () => document.body.classList.remove("printing-doc");
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (loadError || loading || !data) {
    return (
      <div className="modal-bg" onClick={onClose}>
        <div className="modal doc-modal" onClick={e => e.stopPropagation()}>
          {loadError ? <LoadError message={loadError} onRetry={retryLoad} onClose={onClose} /> : <div className="loading">불러오는 중…</div>}
        </div>
      </div>
    );
  }

  const y = data.요약 || {};
  const labels = {
    "정의": "직접생산 정의",
    "생산공장": "생산공장",
    "생산시설": "생산시설",
    "생산인력": "생산인력",
    "생산공정_전체": "생산공정 (전체)",
    "생산공정_필수": "생산공정 (필수)",
    "기타": "기타",
  };
  const order = ["정의", "생산공장", "생산시설", "생산인력", "생산공정_전체", "생산공정_필수", "기타"];
  const evi = y.증빙 || {};
  const doc = (data.문서 && (data.문서.sections?.length || data.문서.별첨?.length)) ? data.문서 : null;

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal doc-modal" ref={topRef} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>

        {/* 종이에서만 보이는 머리 — 손에 쥔 인쇄물이 무슨 문서인지, 어느 고시의
            몇 번 품목인지, 언제 뽑은 것인지가 적혀 있어야 한다 */}
        <div className="doc-printhead">
          <div className="dph-t">직접생산 확인기준 — 경쟁제품 제{data.경쟁제품번호}호</div>
          <div className="dph-s">
            {data.출처}{쪽표기 ? ` · 고시 원문 ${쪽표기}` : ""}
            <span>출력 {new Date().toLocaleString("ko-KR", { dateStyle: "medium", timeStyle: "short" })}</span>
          </div>
        </div>

        <h2>#{data.경쟁제품번호} {data.분류명}</h2>
        <div className="doc-meta">
          {data.세부제품.map((s, i) => <span key={i} className="chip">{s}</span>)}
          <div style={{ marginTop: 4 }}>
            <b>출처:</b> {data.출처}
            {쪽표기 && <span className="doc-page"> · 고시 원문 {쪽표기}</span>}
          </div>
        </div>

        {/* 요약 — 정의·생산공장·생산시설·인력·공정·기타
            법령API 판본은 표가 통째로 뭉쳐 오므로 구조화(data.문서)해서 렌더 */}
        <div className="doc-section">
          <h3>직접생산 확인기준</h3>
          {doc ? (
            <>
              {doc.정의 && (
                <div className="doc-subsection">
                  <div className="label">직접생산 정의</div>
                  <div className="body">{doc.정의}</div>
                </div>
              )}
              {doc.sections.map((s, i) => (
                <div key={i} className="doc-subsection">
                  <div className="label">{s.항목}</div>
                  <ul className="doc-lines">
                    {s.내용.map((ln, j) => <li key={j}>{ln}</li>)}
                  </ul>
                </div>
              ))}
              <p className="doc-caveat">
                원문은 표 형식이나 이 판본은 줄바꿈 없이 저장돼 있어 자동 복원한 것 —
                비고란 문구가 내용에 섞여 있을 수 있음. 정확한 확인은 원본 문서로.
              </p>
            </>
          ) : order.some(k => y[k]) ? (
            order.filter(k => y[k]).map(k => (
              <div key={k} className="doc-subsection">
                <div className="label">{labels[k]}</div>
                <div className="body">{y[k]}</div>
              </div>
            ))
          ) : (
            <p className="doc-caveat">
              이 판본에는 확인기준 본문이 수록돼 있지 않음(설비·공정 목록만 정리됨).
              {data.짝판본?.본문있음 && ` 본문은 ${data.짝판본.출처} 판본에 있음.`}
            </p>
          )}
        </div>

        {/* 별첨 표 (생산시설·생산공정 세부설명) */}
        {doc && doc.별첨.length > 0 && doc.별첨.map((a, i) => (
          <div key={i} className="doc-section">
            <h3>[별첨 {a.번호}] {a.제목}</h3>
            {[...new Set(a.rows.map(r => r.표))].map(tno => (
              <table key={tno} className="doc-table attach">
                <thead>
                  <tr><th className="no">연번</th><th className="nm">명칭</th><th>세부설명</th></tr>
                </thead>
                <tbody>
                  {a.rows.filter(r => r.표 === tno).map((r, j) => (
                    <tr key={j}>
                      <td className="no">{r.연번}</td>
                      <td className="name">{r.명}</td>
                      <td>{r.설명}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ))}
          </div>
        ))}

        {/* 반대 판본 안내 — 두 판본은 상보적 */}
        {data.짝판본 && (
          <div className="doc-pair">
            같은 품목이 <b>{data.짝판본.출처}</b> 판본에도 있음
            {data.짝판본.필요설비수 > 0 && ` — 필요설비 ${data.짝판본.필요설비수}종 정리본`}
            {data.짝판본.본문있음 && data.짝판본.필요설비수 === 0 && " — 확인기준 본문 수록"}
          </div>
        )}

        {/* 증빙 */}
        {Object.keys(evi).length > 0 && (
          <div className="doc-section">
            <h3>필요 서류 (증빙)</h3>
            <EvidenceCards evi={evi} />
          </div>
        )}

        {/* 생산시설 상세 */}
        {data.생산시설상세 && data.생산시설상세.length > 0 && (
          <div className="doc-section">
            <h3>생산시설 상세 ({data.생산시설상세.length})</h3>
            <table className="doc-table">
              <thead>
                <tr>
                  <th>설비명</th>
                  <th>스펙·설명</th>
                </tr>
              </thead>
              <tbody>
                {data.생산시설상세.map((d, i) => (
                  <tr key={i}>
                    <td className="name">{d.명}</td>
                    <td>{d.설명}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 생산공정 상세 */}
        {data.생산공정상세 && data.생산공정상세.length > 0 && (
          <div className="doc-section">
            <h3>생산공정 상세 ({data.생산공정상세.length})</h3>
            <table className="doc-table">
              <thead>
                <tr>
                  <th>공정명</th>
                  <th>설명</th>
                </tr>
              </thead>
              <tbody>
                {data.생산공정상세.map((d, i) => (
                  <tr key={i}>
                    <td className="name">{d.명}</td>
                    <td>{d.설명}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {원문쪽 && (
          <div className="doc-srcnote">
            <b>근거로 낼 것은 [고시 원문 {쪽표기}]</b> — 관보 원본 쪽을 그대로 오려 줍니다.
            이 화면을 인쇄한 것은 우리가 정리한 자료라 <b>편집본으로 보일 수 있습니다</b>.
            {원문쪽.쪽수 > 0 && ` (원본 ${원문쪽.쪽수}쪽 · 한 쪽에 고시 두 면이 얹혀 있어 앞뒤 품목이 조금 걸칠 수 있습니다)`}
          </div>
        )}

        <div className="doc-actions">
          <button className="btn" onClick={print}
                  title="이 품목의 확인기준만 인쇄합니다 (고시 전체가 아님)">
            이 품목만 인쇄
          </button>
          {원문쪽 && (
            <button className="btn-src" onClick={원문열기}
                    title="관보 원본에서 이 품목이 실린 쪽만 오려 새 탭으로 엽니다. 거기서 인쇄하면 원본 그대로입니다">
              고시 원문 {쪽표기} 열기 · 인쇄
            </button>
          )}
          {data.원본문서 ? (
            <button className="btn-download" onClick={dl}>원본 hwpx 다운로드</button>
          ) : (
            <span style={{ color: "var(--muted)", fontSize: 12, alignSelf: "center" }}>
              (원본 파일 미보유)
            </span>
          )}
          <button className="btn" onClick={onClose}>닫기</button>
        </div>
      </div>
    </div>
  );
}

// 제출서류 미리보기 + 작업공정 편집 + 다운로드
export function DocPreviewModal({ jik, forms, onClose, showToast }) {
  const { loadError, failLoad, clearLoadError, attempt, retryLoad } = useLoadError();

  const topRef = useTopOnOpen(jik?.id);
  const [active, setActive] = useState(forms[0]?.key || "보유목록확인서");
  const [pv, setPv] = useState(null);
  const [loading, setLoading] = useState(false);
  const [steps, setSteps] = useState(null);     // 작업공정 편집 상태
  const [분류명, set분류명] = useState("");
  const [isDefault, setIsDefault] = useState(true);
  const [saving, setSaving] = useState(false);
  const eid = (jik.ids && jik.ids[0]) || jik.id;

  useEffect(() => {
    const onKey = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    clearLoadError(); setLoading(true); setPv(null); setSteps(null);
    api(`/documents/preview?equipment_id=${eid}&form=${encodeURIComponent(active)}`)
      .then(d => {
        setPv(d);
        if (active === "작업공정도") {
          const cls = (d.분류명_hint || "");
          // 공정 override 로드
          const m = d.tables[0];
          set분류명(d.분류명_key || "");
          api(`/documents/process?분류명=${encodeURIComponent(d.분류명_key || "")}`)
            .then(pr => { setSteps(pr.steps); setIsDefault(pr.is_default); }).catch(loadFail("공정 설정"));
        }
      })
      .catch(failLoad)
      .finally(() => setLoading(false));
  }, [active, eid, attempt]);

  const saveSteps = async () => {
    setSaving(true);
    try {
      await api("/documents/process", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 분류명, steps }),
      });
      showToast("작업공정 저장됨"); setIsDefault(!(steps && steps.length));
    } catch (e) { showToast("저장 실패: " + e.message); }
    finally { setSaving(false); }
  };
  const restoreSteps = async () => {
    setSaving(true);
    try {
      await api("/documents/process", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 분류명, steps: [] }),
      });
      const pr = await api(`/documents/process?분류명=${encodeURIComponent(분류명)}`);
      setSteps(pr.steps); setIsDefault(pr.is_default); showToast("기본 공정으로 복원");
    } catch (e) { showToast("실패: " + e.message); }
    finally { setSaving(false); }
  };

  const download = async () => {
    const ids = jik.ids || [jik.id];
    try {
      const blob = await api("/documents/bulk", {
        as: "blob",
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ equipment_ids: ids, forms: forms.map(f => f.key) }),
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `${jik.법인}_${(jik.대상명들 || [jik.대상명]).join("_")}_서류.zip`;
      document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
      showToast("다운로드 완료");
    } catch (e) { showToast("다운로드 실패: " + e.message); }
  };

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal doc-preview" ref={topRef} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>{(jik.대상명들 || [jik.대상명]).join(" · ")} — 제출서류 미리보기</h2>
        <div className="dp-formtabs">
          {forms.map(f => (
            <button key={f.key} className={active === f.key ? "active" : ""}
                    onClick={() => setActive(f.key)}>{f.label}</button>
          ))}
        </div>

        {loadError ? <LoadError message={loadError} onRetry={retryLoad} /> : loading || !pv ? (
          <div className="loading">불러오는 중…</div>
        ) : active === "작업공정도" && steps ? (
          <div className="dp-process">
            <div className="dp-proc-head">
              작업공정 {isDefault ? <span className="dp-badge">기본</span> : <span className="dp-badge edited">수정됨</span>}
              <span className="dp-hint">이 품목({분류명 || "미지정"}) 공정을 편집하면 서류에 반영됩니다.</span>
            </div>
            {steps.map((s, i) => (
              <div key={i} className="dp-step">
                <span className="dp-num">{i + 1}</span>
                <input className="dp-item" value={s.항목} placeholder="항목(공정명)"
                       onChange={e => setSteps(steps.map((x, j) => j === i ? { ...x, 항목: e.target.value } : x))} />
                <textarea className="dp-content" value={s.내용} placeholder="내용" rows={2}
                          onChange={e => setSteps(steps.map((x, j) => j === i ? { ...x, 내용: e.target.value } : x))} />
                <button className="dp-del" onClick={() => setSteps(steps.filter((_, j) => j !== i))}>×</button>
              </div>
            ))}
            <div className="dp-proc-btns">
              <button className="btn-sm" onClick={() => setSteps([...steps, { 항목: "", 내용: "" }])}>+ 단계 추가</button>
              <button className="btn-sm primary" disabled={saving} onClick={saveSteps}>저장</button>
              <button className="btn-sm" disabled={saving || isDefault} onClick={restoreSteps}>기본 복원</button>
            </div>
          </div>
        ) : (
          pv.tables.map((t, ti) => (
            <div key={ti} className="dp-table-wrap">
              <div className="dp-table-title">{t.title} ({t.rows.length}행)</div>
              <table className="dp-table">
                <thead><tr>{t.cols.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
                <tbody>
                  {t.rows.length === 0 ? (
                    <tr><td colSpan={t.cols.length} className="dp-empty">해당 없음</td></tr>
                  ) : t.rows.map((r, ri) => (
                    <tr key={ri}>{r.map((cell, ci) => <td key={ci}>{cell}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))
        )}

        <div className="dp-foot">
          <span className="dp-foot-note">받은 hwpx는 한글에서 열어 확인·제출하세요.</span>
          <button className="dp-download" onClick={download}>↓ 이 품목 서류 ZIP 다운로드</button>
        </div>
      </div>
    </div>
  );
}

// ─── 제출서류 체크리스트 ───
const DOC_STATE_NEXT = { "없음": "준비중", "준비중": "완료", "완료": "해당없음", "해당없음": "없음" };

function DocRow({ doc, badge, onCycle, onEdit, onRemove, onGenerate }) {
  const na = doc.상태 === "해당없음";
  return (
    <div className={"doc-row st-" + doc.상태}>
      <button className={"doc-state st-" + doc.상태} onClick={() => onCycle(doc)}
              title="클릭: 없음 → 준비중 → 완료 → 해당없음">
        {doc.상태}
      </button>
      <div className={"doc-name" + (na ? " na" : "")} onClick={() => onEdit(doc)}
           title={doc.비고 ? doc.비고 + " (클릭: 편집)" : "클릭: 편집"}>
        <span className="doc-seq">{doc.순번}.</span> {doc.서류명}
        {doc.비고 && <span className="doc-note">{doc.비고}</span>}
      </div>
      {badge}
      {doc.연동 && doc.연동.startsWith("form:") && onGenerate && (
        <button className="doc-gen" onClick={onGenerate} title="서류 미리보기·다운로드">생성</button>
      )}
      <button className="doc-del" onClick={() => onRemove(doc)} title="항목 삭제">✕</button>
    </div>
  );
}

export function docProgress(docs) {
  const countable = docs.filter(d => d.상태 !== "해당없음");
  return { done: countable.filter(d => d.상태 === "완료").length, total: countable.length };
}

// 서류 목록 공용 로직 (상태 순환·편집·삭제·추가)
function useDocActions(reload, showToast) {
  const cycle = async (doc) => {
    try {
      await api(`/submission_docs/${doc.id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 상태: DOC_STATE_NEXT[doc.상태] || "없음" }),
      });
      reload();
    } catch (e) { showToast("상태 변경 실패: " + e.message); }
  };
  const remove = async (doc) => {
    if (!confirm(`"${doc.서류명}" 항목을 삭제할까요?`)) return;
    try {
      await api(`/submission_docs/${doc.id}`, { method: "DELETE" });
      reload();
    } catch (e) { showToast("삭제 실패: " + e.message); }
  };
  return { cycle, remove };
}

export function DocChecklist({ title, docs, 법인, 직생_id, recalCount, matOverCount, reload, showToast, onGenerate }) {
  const [editing, setEditing] = useState(null);   // null | {} | doc
  const { cycle, remove } = useDocActions(reload, showToast);
  const sorted = [...docs].sort((a, b) => a.순번 - b.순번 || a.id - b.id);
  const badgeFor = (doc) => {
    if (doc.연동 === "교정" && recalCount > 0)
      return <span className="doc-badge warn">재교정 필요 {recalCount}대</span>;
    if (doc.연동 === "원부자재" && matOverCount > 0)
      return <span className="doc-badge warn">1년초과 {matOverCount}건</span>;
    return null;
  };
  return (
    <div className="doc-checklist">
      {title && <h5 className="doc-list-title">{title}</h5>}
      {sorted.map(d => (
        <DocRow key={d.id} doc={d} badge={badgeFor(d)}
                onCycle={cycle} onEdit={setEditing} onRemove={remove}
                onGenerate={onGenerate} />
      ))}
      <button className="doc-add" onClick={() => setEditing({})}>+ 서류 추가</button>
      {editing !== null && (
        <DocEditModal doc={editing.id ? editing : null}
                      scope={editing.id ? null : { 법인: 법인 || "일산", 직생_id: 직생_id ?? null }}
                      onClose={() => setEditing(null)}
                      onSaved={() => { setEditing(null); reload(); }}
                      showToast={showToast} />
      )}
    </div>
  );
}

export function CommonDocsCard({ corp, docs, reload, showToast }) {
  const [open, setOpen] = useState(true);
  const p = docProgress(docs);
  return (
    <div className="renewal-card common-docs">
      <div className="rc-head" style={{ cursor: "pointer" }} onClick={() => setOpen(o => !o)}>
        <span className="법인">{corp}</span>
        <h3>공통서류 {open ? "▾" : "▸"}</h3>
        <span className={"rc-progress " + (p.done === p.total && p.total > 0 ? "done" : "")}>
          {p.done}/{p.total}
        </span>
        <span className="rc-common-hint">법인 전체 제출 묶음 — 사업자·시설·인력·공과금</span>
      </div>
      {p.total > 0 && (
        <div className="rc-bar">
          <span className={"rc-bar-fill" + (p.done === p.total ? " done" : "")}
                style={{ width: (p.total ? p.done / p.total * 100 : 0) + "%" }}></span>
        </div>
      )}
      {open && (
        <DocChecklist docs={docs} 법인={corp} 직생_id={null}
                      reload={reload} showToast={showToast} />
      )}
    </div>
  );
}

export function DocEditModal({ doc, scope, onClose, onSaved, showToast }) {
  const [f, setF] = useState(() => doc ? { ...doc } : { 서류명: "", 비고: "" });
  const [saving, setSaving] = useState(false);
  const save = async () => {
    if (!f.서류명 || !f.서류명.trim()) { showToast("서류명을 입력하세요"); return; }
    setSaving(true);
    try {
      if (doc) {
        await api(`/submission_docs/${doc.id}`, {
          method: "PUT", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 서류명: f.서류명.trim(), 비고: f.비고 || null }),
        });
      } else {
        await api(`/submission_docs`, {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 법인: scope.법인, 직생_id: scope.직생_id,
                                 서류명: f.서류명.trim(), 비고: f.비고 || null }),
        });
      }
      onSaved();
    } catch (e) { showToast("저장 실패: " + e.message); }
    finally { setSaving(false); }
  };
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal-sm task-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <h3>{doc ? "서류 편집" : "서류 추가"}</h3>
          <button className="modal-x" onClick={onClose}>✕</button>
        </div>
        <div className="task-form">
          <label>서류명</label>
          <input value={f.서류명 || ""} onChange={e => setF(p => ({ ...p, 서류명: e.target.value }))}
                 autoFocus onKeyDown={e => { if (e.key === "Enter") save(); }} />
          <label>비고</label>
          <input value={f.비고 || ""} onChange={e => setF(p => ({ ...p, 비고: e.target.value }))}
                 placeholder="발급처·주의사항" />
        </div>
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>취소</button>
          <button className="btn primary" disabled={saving} onClick={save}>
            {saving ? "저장 중…" : "저장"}
          </button>
        </div>
      </div>
    </div>
  );
}
