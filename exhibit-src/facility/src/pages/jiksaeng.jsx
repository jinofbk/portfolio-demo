import React, { useState, useEffect, useCallback } from "react";
import { api } from "../lib/api.js";
import { fmtRemain, gunLabel } from "../lib/format.js";
import { ChipRow, EquipmentPicker, EvidenceCards, ItemPicker } from "../ui/bits.jsx";

export function JiksaengView({ rows, onSelect, statusKey }) {
  return (
    <table className="recal-table">
      <thead>
        <tr>
          <th style={{ width: "20%" }}>직접생산 (갱신일)</th>
          <th style={{ width: "10%" }}>잔여</th>
          <th style={{ width: "8%" }}>재교정수</th>
          <th>재교정 필요 설비</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(jik => (
          <tr key={jik.id}>
            <td>
              <div className="recal-eq-name" onClick={() => onSelect(jik.id)}>
                {jik.대상명}
              </div>
              <div className="recal-eq-meta">
                {jik.법인} · 갱신 {jik.갱신일}
              </div>
            </td>
            <td>
              <span className={"recal-impact-num " + (jik.잔여일 < 90 ? "" : "")}
                    style={{ color: jik.잔여일 < 90 ? "var(--st-만료)" : "var(--st-임박)" }}>
                D{jik.잔여일 >= 0 ? "-" : "+"}{Math.abs(jik.잔여일)}
              </span>
            </td>
            <td>
              <span className="recal-impact-num">{jik.recal_count}</span>
            </td>
            <td>
              <ChipRow items={jik.recal_equipments} max={2} render={e => (
                <span key={e.id} className="recal-jik-chip"
                      onClick={() => onSelect(e.id)}
                      title={`만료 ${e.만료일 || "—"}`}>
                  {e.대상명}
                  {e.식별번호 && <span className="법인">{e.식별번호}</span>}
                  <span className="dday urgent">{e.만료일 || "—"}</span>
                </span>
              )} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function JiksaengCoverageSection({ jikCov, showSuspect, setShowSuspect, onJump, onOpenDoc, reload, showToast, jikName, onCreate }) {
  const real = jikCov.matches.filter(m => m.summary.필요 > 0);
  const suspect = jikCov.matches.filter(m => m.summary.필요 === 0);
  const jik = jikCov.equipment;
  const [pickItem, setPickItem] = useState(false);
  const [pickFor, setPickFor] = useState(null);

  const eqAlias = async (type, key, value, 분류명, 설비id) => {
    try {
      await api("/alias/manual", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, key, value: value || null, 분류명: 분류명 || null,
                               설비id: 설비id ?? null }),
      });
      showToast && showToast(type + " 적용됨");
      reload && reload();
    } catch (e) { showToast && showToast("실패: " + e.message); }
  };
  // 기존연결: 이 품목의 매칭제외(X로 숨긴 것)를 먼저 해제한 뒤 별칭 연결 — X↔연결 왕복 가능
  // (설비id를 함께 보내 그 개체만 정확히 해제/제외 — 이름 기준이면 같은 계열 설비가 휩쓸림)
  const connectEq = async (need, eq, 분류명) => {
    try {
      const dp = new URLSearchParams({ type: "매칭제외", key: need.필요설비, value: eq.대상명 });
      if (분류명) dp.set("분류명", 분류명);
      if (eq.id != null) dp.set("설비id", String(eq.id));
      await api(`/alias/manual?${dp}`, { method: "DELETE" });
      await api("/alias/manual", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "별칭", key: need.필요설비, value: eq.대상명,
                               설비id: eq.id ?? null }),
      });
      showToast && showToast("연결됨");
      reload && reload();
    } catch (e) { showToast && showToast("실패: " + e.message); }
    setPickFor(null);
  };
  const eqDel = async (type, key, value, 분류명) => {
    try {
      const p = new URLSearchParams({ type, key });
      if (value) p.set("value", value);
      if (분류명) p.set("분류명", 분류명);
      await api(`/alias/manual?${p}`, { method: "DELETE" });
      showToast && showToast("해제됨");
      reload && reload();
    } catch (e) { showToast && showToast("실패: " + e.message); }
  };
  const saveNeeds = async (itemId, lines) => {
    try {
      await api(`/jiksaeng/items/${itemId}/needs`, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 필요설비: lines }),
      });
      showToast && showToast("필요설비 저장됨");
      reload && reload();
    } catch (e) { showToast && showToast("실패: " + e.message); }
  };
  const restoreNeeds = async (itemId) => {
    if (!confirm("공문서(원본) 필요설비로 되돌릴까요? 수동 편집 내용이 사라집니다.")) return;
    try {
      await api(`/jiksaeng/items/${itemId}/needs`, { method: "DELETE" });
      showToast && showToast("원본 복원됨");
      reload && reload();
    } catch (e) { showToast && showToast("실패: " + e.message); }
  };

  const linkItem = async (item) => {
    try {
      await api("/alias/manual", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "품목연결", key: jikName, value: String(item.id) }),
      });
      showToast && showToast("품목 연결됨");
      setPickItem(false);
      reload && reload();
    } catch (e) { showToast && showToast("실패: " + e.message); }
  };
  const unlinkItem = async (item) => {
    try {
      const p = new URLSearchParams({ type: "품목연결", key: jikName, value: String(item.id) });
      await api(`/alias/manual?${p}`, { method: "DELETE" });
      showToast && showToast("연결 해제됨");
      reload && reload();
    } catch (e) { showToast && showToast("실패: " + e.message); }
  };

  return (
    <div className="modal-section">
      <h3>필요 교정장비 추적 (직접생산 갱신일 ↔ 교정 만료일)
        <button className="btn-doc" style={{ marginLeft: 8 }}
                onClick={() => setPickItem(true)}>+ 품목 직접 연결</button>
      </h3>
      <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 8 }}>
        직접생산 갱신일 <b style={{ color: "var(--text)" }}>{jik.만료일 || "—"}</b>
        {jik.잔여일 != null && <span> (D{jik.잔여일 >= 0 ? "-" : "+"}{Math.abs(jik.잔여일)})</span>}
        {" "}기준 — 매칭된 교정장비 만료일이 그 전이면 <span className="prio 지금재교정">지금재교정</span>
      </div>
      {real.length === 0 ? (
        <div className="match-empty">
          필요설비 정보가 등록된 매칭 품목이 없습니다.
          <div style={{ fontSize: 12, marginTop: 5, lineHeight: 1.5 }}>
            (SW·서비스는 검교정 설비가 원래 불요.
            하드웨어인데 비어 있으면 위 <b>+ 품목 직접 연결</b>로 고시 품목을 연결하면 필요설비가 채워집니다.)
          </div>
        </div>
      ) : real.map((m, i) => (
        <MatchCard key={i} m={m} onJump={onJump} onOpenDoc={onOpenDoc}
                   onUnlink={m.item.수동연결 ? () => unlinkItem(m.item) : null}
                   onEqAlias={eqAlias} onEqDel={eqDel}
                   onPickFor={(c, cls) => setPickFor({ need: c, 분류명: cls })} onCreate={onCreate}
                   onSaveNeeds={saveNeeds} onRestoreNeeds={restoreNeeds} />
      ))}
      {suspect.length > 0 && (
        <>
          <button className="toggle-suspect" onClick={() => setShowSuspect(s => !s)}>
            {showSuspect ? "▼" : "▶"} 필요설비 미등록 매칭 {suspect.length} 건 (설비정보 없는 품목)
          </button>
          {showSuspect && suspect.map((m, i) => (
            <MatchCard key={i} m={m} onJump={onJump} onOpenDoc={onOpenDoc} noNeed
                       onUnlink={m.item.수동연결 ? () => unlinkItem(m.item) : null}
                       onEqAlias={eqAlias} onEqDel={eqDel}
                       onPickFor={(c, cls) => setPickFor({ need: c, 분류명: cls })} onCreate={onCreate}
                       onSaveNeeds={saveNeeds} onRestoreNeeds={restoreNeeds} />
          ))}
        </>
      )}
      {pickItem && (
        <ItemPicker jikName={jikName} onClose={() => setPickItem(false)} onPick={linkItem} />
      )}
      {pickFor && (
        <EquipmentPicker need={pickFor.need} corp={jik.법인} gun={jik.제품군} onClose={() => setPickFor(null)}
          onPick={(eq) => connectEq(pickFor.need, eq, pickFor.분류명)} />
      )}
    </div>
  );
}

function MatchCard({ m, onJump, onOpenDoc, noNeed, onUnlink, onEqAlias, onEqDel, onPickFor, onCreate, onSaveNeeds, onRestoreNeeds }) {
  const it = m.item;
  const s = m.summary;
  const [showEvi, setShowEvi] = useState(false);
  const [editNeeds, setEditNeeds] = useState(null);   // null=비편집, string=textarea
  const 수정됨 = m.필요설비_수정됨;
  return (
    <div className={"jik-match-card " + (noNeed ? "no-need" : "")}>
      <div className="jmc-head">
        <span className="num">#{it.경쟁제품번호}</span>
        <span className="nm">
          {it.매칭세부제품 && it.매칭세부제품.length > 0
            ? it.매칭세부제품.join(", ")
            : it.분류명}
        </span>
        {it.매칭세부제품 && it.매칭세부제품.length > 0 && (
          <span className="src" style={{ opacity: .6 }}>({it.분류명})</span>
        )}
        {it.수동연결 && (
          <span className="src" style={{ color: "var(--accent)", fontWeight: 600 }}>
            수동연결
            {onUnlink && (
              <button onClick={onUnlink} title="연결 해제"
                      style={{ marginLeft: 4, border: "none", background: "transparent",
                               cursor: "pointer", color: "#c0392b" }}>✕</button>
            )}
          </span>
        )}
        <span className="src">{it.출처}</span>
        {m.증빙 && Object.keys(m.증빙).length > 0 && (
          <button onClick={() => setShowEvi(s => !s)}
                  style={{ background: "var(--bg-soft)", border: "1px solid var(--border)",
                           borderRadius: 4, padding: "2px 8px", fontSize: 11, cursor: "pointer" }}>
            서류 {showEvi ? "▲" : "▼"}
          </button>
        )}
        <button className="btn-doc" onClick={() => onOpenDoc && onOpenDoc(it.id)}>
          공문서
        </button>
        {onSaveNeeds && (
          <button className="btn-doc" title="공문서 파싱이 깨진 필요설비를 직접 수정"
                  onClick={() => setEditNeeds(editNeeds === null ? (m.coverage || []).map(c => c.필요설비).join("\n") : null)}>
            {editNeeds === null ? "✎ 필요설비" : "닫기"}
          </button>
        )}
        {수정됨 && <span className="needs-edited">✎ 수동수정됨</span>}
      </div>
      {editNeeds !== null && (
        <div className="needs-edit" style={{ margin: "8px 0" }}>
          <p className="needs-hint">공문서 파싱 노이즈(예: "~", 설명문장)를 직접 정리하세요. 한 줄에 설비 하나, 저장하면 이 목록으로 매칭합니다.</p>
          <textarea value={editNeeds} onChange={e => setEditNeeds(e.target.value)}
                    rows={Math.max(5, editNeeds.split("\n").length + 1)} />
          <div className="needs-edit-btns">
            <button className="btn-sm primary" onClick={() => {
              onSaveNeeds(it.id, editNeeds.split("\n").map(s => s.trim()).filter(Boolean));
              setEditNeeds(null);
            }}>저장</button>
            <button className="btn-sm" onClick={() => setEditNeeds(null)}>취소</button>
            {수정됨 && onRestoreNeeds && (
              <button className="btn-sm ghost" onClick={() => { onRestoreNeeds(it.id); setEditNeeds(null); }}>↺ 원본 복원</button>
            )}
          </div>
        </div>
      )}
      {it.세부제품 && it.세부제품.length > 0 && (
        <div className="jmc-sum">
          세부: {it.세부제품.join(", ")}
        </div>
      )}
      {!noNeed && (
        <div className="jmc-sum">
          필요 <b>{s.필요}</b> · 보유 <b>{s.보유}</b>
          {s.지금재교정 > 0 && <span className="alert">⚠ 지금재교정 {s.지금재교정}</span>}
          {s.교정임박 > 0 && <span className="alert soon">교정임박 {s.교정임박}</span>}
          {s.미보유 > 0 && <> · 미보유 <b>{s.미보유}</b></>}
          {s.계약이용 > 0 && <> · 계약 {s.계약이용}</>}
          {s.교정불요 > 0 && <> · 면제 {s.교정불요}</>}
        </div>
      )}
      {showEvi && m.증빙 && (
        <div style={{ margin: "8px 0" }}>
          <EvidenceCards evi={m.증빙} />
        </div>
      )}
      {m.coverage.length > 0 && (
        <table className="jmc-table">
          <thead>
            <tr>
              <th style={{ width: "35%" }}>필요 설비</th>
              <th style={{ width: "12%" }}>상태</th>
              <th>보유 매칭 (만료일 / 우선순위)</th>
            </tr>
          </thead>
          <tbody>
            {m.coverage.map((c, i) => {
              const state = c.대표상태 || (c.매칭.length > 0 ? "보유"
                : c.계약이용 ? "계약" : c.교정불요 ? "면제" : "미보유");
              const cls = state === "지금재교정" ? "recal"
                : state === "교정임박" ? "soon"
                : state === "미보유" ? "miss"
                : state === "계약" ? "contract"
                : state === "면제" ? "exempt" : "";
              return (
                <tr key={i} className={"jmc-row " + cls}>
                  <td>
                    <div>{c.필요설비}
                      {c.표준명 && <span className="cov-canon"> → {c.표준명}</span>}
                    </div>
                  </td>
                  <td>
                    <span className={"cov-state " + (state === "지금재교정" ? "만료" : state === "교정임박" ? "주의" : state)}>
                      {state}
                    </span>
                  </td>
                  <td>
                    {c.매칭.length > 0 ? (
                      c.매칭.map(h => (
                        <span key={h.id} className="jmc-hit-wrap">
                          <button className="jmc-hit" onClick={() => onJump(h.id)}>
                            #{h.id} {h.대상명}
                            {h.대분류 && <span className={"gun-tag " + gunLabel(h.대분류)}>{gunLabel(h.대분류)}</span>}
                            {h.식별번호 && <span style={{ color: "var(--muted)" }}> · {h.식별번호}</span>}
                            {h.우선순위 !== "상시유효" && <>{" · "}만료 {h.만료일 || "—"}</>}
                            <span className={"prio " + h.우선순위}>{h.우선순위}</span>
                          </button>
                          {onEqAlias && (
                            <button className="cov-x" title="이 매칭을 이 품목에서 제외 (기존 연결로 되돌릴 수 있음)"
                                    onClick={() => { if (confirm(`"${h.대상명}" 매칭을 이 품목에서 제외할까요?\n(나중에 '기존 연결'로 다시 연결할 수 있습니다)`)) onEqAlias("매칭제외", c.필요설비, h.대상명, it.분류명, h.id); }}>✕</button>
                          )}
                        </span>
                      ))
                    ) : state === "계약" ? (
                      <span className="miss-actions"><span className="muted">외부 계약</span>
                        {onEqDel && <button onClick={() => onEqDel("계약이용", c.필요설비)}>해제</button>}</span>
                    ) : state === "면제" ? (
                      <span className="miss-actions"><span className="muted">교정 불요</span>
                        {onEqDel && <button onClick={() => onEqDel("교정불요", c.필요설비)}>해제</button>}</span>
                    ) : (
                      <div className="miss-actions">
                        {onPickFor && <button className="ma-link" onClick={() => onPickFor(c, it.분류명)}>기존 연결</button>}
                        {onCreate && <button className="ma-new"
                          onClick={() => onCreate({ 대상명: c.표준명 || c.필요설비, 유형: "교정" })}>+ 신규</button>}
                        {onEqAlias && <button onClick={() => onEqAlias("계약이용", c.필요설비)}>계약</button>}
                        {onEqAlias && <button onClick={() => onEqAlias("교정불요", c.필요설비)}>교정불요</button>}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// 직생 품목 페이지
// ──────────────────────────────────────────────────────────

export function JiksaengPage({ onSelectEquipment, onOpenDoc, statusKey, showToast, onCreate }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [src, setSrc] = useState("");   // "" = 전체(같은 품목은 한 줄로 합침). 별표본만 보면 통합배선반 같은 품목이 빠진다
  const [q, setQ] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [coverage, setCoverage] = useState(null);
  const [covLoading, setCovLoading] = useState(false);
  const [corp, setCorp] = useState("");   // 법인 필터: "" 전체 / 파주 / 일산

  // 품목 목록 로드
  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (src) params.set("출처", src); else params.set("합침", "1");
    if (q) params.set("q", q);
    api(`/jiksaeng/items?${params}`)
      .then(d => setItems(d.items))
      .catch(e => showToast("목록 실패: " + e.message))
      .finally(() => setLoading(false));
  }, [src, q]);

  // 선택 품목 coverage (수동 재조회 가능)
  const loadCoverage = useCallback(() => {
    if (selectedId == null) { setCoverage(null); return; }
    setCovLoading(true);
    const p = new URLSearchParams();
    if (corp) p.set("법인", corp);
    api(`/jiksaeng/items/${selectedId}/coverage?${p}`)
      .then(setCoverage)
      .catch(e => showToast("coverage 실패: " + e.message))
      .finally(() => setCovLoading(false));
  }, [selectedId, corp]);
  useEffect(() => { loadCoverage(); }, [loadCoverage]);

  return (
    <div className="jik-app">
      <aside className="jik-list">
        <div className="jik-list-head">
          <input type="text" placeholder="분류명·세부제품 검색"
                 value={q} onChange={e => setQ(e.target.value)} />
          <div className="src-tabs">
            <button className={src === "" ? "active" : ""}
                    onClick={() => setSrc("")}>전체</button>
            <button className={src === "중기부" ? "active" : ""}
                    onClick={() => setSrc("중기부")}>별표(중기부)</button>
            <button className={src === "법령API" ? "active" : ""}
                    onClick={() => setSrc("법령API")}>법령API</button>
          </div>
        </div>
        <div className="jik-items">
          {loading ? (
            <div className="loading">불러오는 중…</div>
          ) : items.length === 0 ? (
            <div className="empty" style={{ padding: 40 }}>
              품목 없음
            </div>
          ) : items.map(it => (
            <div key={it.id}
                 className={"jik-item " + (selectedId === it.id ? "active" : "")}
                 onClick={() => setSelectedId(it.id)}>
              <div className="row1">
                <span className="num">#{it.경쟁제품번호}</span>
                <span className="name">{it.분류명}</span>
                {it.필요설비수 > 0 && (
                  <span className="need">필요 {it.필요설비수}</span>
                )}
              </div>
              <div className="sub" title={it.세부제품.join(", ")}>
                {it.세부제품.join(", ") || "(세부제품 없음)"}
              </div>
            </div>
          ))}
        </div>
      </aside>

      <main className="jik-detail">
        {selectedId != null && (
          <div className="corp-tabs">
            <span className="corp-label">보유 매칭 법인:</span>
            {[["", "전체"], ["파주", "파주"], ["일산", "일산"]].map(([v, label]) => (
              <button key={v} className={corp === v ? "active" : ""}
                      onClick={() => setCorp(v)}>{label}</button>
            ))}
          </div>
        )}
        {selectedId == null ? (
          <div className="empty">
            왼쪽에서 직접생산 품목을 선택하세요.
          </div>
        ) : covLoading || !coverage ? (
          <div className="loading">매칭 계산 중…</div>
        ) : (
          <CoverageView
            cov={coverage}
            corp={corp}
            onSelectEquipment={onSelectEquipment}
            onOpenDoc={onOpenDoc}
            statusKey={statusKey}
            reload={loadCoverage}
            showToast={showToast}
            onCreate={onCreate}
          />
        )}
      </main>
    </div>
  );
}

function CoverageView({ cov, corp, onSelectEquipment, onOpenDoc, statusKey, reload, showToast, onCreate }) {
  const { item, coverage, summary, 증빙 } = cov;
  const 수정됨 = cov.필요설비_수정됨;
  const [pickFor, setPickFor] = useState(null);
  const [editNeeds, setEditNeeds] = useState(null);   // null=비편집, string=textarea 내용

  const saveNeeds = async () => {
    const lines = editNeeds.split("\n").map(s => s.trim()).filter(Boolean);
    try {
      await api(`/jiksaeng/items/${item.id}/needs`, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 필요설비: lines }),
      });
      showToast && showToast("필요설비 저장됨");
      setEditNeeds(null); reload && reload();
    } catch (e) { showToast && showToast("실패: " + e.message); }
  };
  const restoreNeeds = async () => {
    if (!confirm("공문서(원본) 필요설비로 되돌릴까요? 수동 편집 내용이 사라집니다.")) return;
    try {
      await api(`/jiksaeng/items/${item.id}/needs`, { method: "DELETE" });
      showToast && showToast("원본 복원됨");
      setEditNeeds(null); reload && reload();
    } catch (e) { showToast && showToast("실패: " + e.message); }
  };

  const post = async (type, key, value, 분류명, 설비id) => {
    try {
      await api("/alias/manual", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, key, value: value || null, 분류명: 분류명 || null,
                               설비id: 설비id ?? null }),
      });
      showToast && showToast(type + " 적용됨");
      reload && reload();
    } catch (e) { showToast && showToast("실패: " + e.message); }
  };
  const del = async (type, key, value) => {
    try {
      const p = new URLSearchParams({ type, key });
      if (value) p.set("value", value);
      await api(`/alias/manual?${p}`, { method: "DELETE" });
      showToast && showToast("해제됨");
      reload && reload();
    } catch (e) { showToast && showToast("실패: " + e.message); }
  };
  // 기존연결: 이 품목의 매칭제외를 먼저 해제 후 별칭 연결 (X↔연결 왕복)
  const connectEq = async (need, eq) => {
    try {
      const dp = new URLSearchParams({ type: "매칭제외", key: need.필요설비, value: eq.대상명 });
      if (item.분류명) dp.set("분류명", item.분류명);
      if (eq.id != null) dp.set("설비id", String(eq.id));
      await api(`/alias/manual?${dp}`, { method: "DELETE" });
      await api("/alias/manual", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "별칭", key: need.필요설비, value: eq.대상명,
                               설비id: eq.id ?? null }),
      });
      showToast && showToast("연결됨");
      reload && reload();
    } catch (e) { showToast && showToast("실패: " + e.message); }
    setPickFor(null);
  };

  return (
    <div>
      <h2>
        #{item.경쟁제품번호} {item.분류명}
        <button className="btn-doc" style={{ marginLeft: 10, verticalAlign: "middle" }}
                onClick={() => onOpenDoc && onOpenDoc(item.id)}>
          공문서 보기
        </button>
        <button className="btn-checklist" style={{ marginLeft: 6, verticalAlign: "middle" }}
                onClick={() => window.open(`/jiksaeng/items/${item.id}/checklist${corp ? `?법인=${encodeURIComponent(corp)}` : ""}`, "_blank")}
                title="이 품목의 필요설비·서류 체크리스트 엑셀">↓ 체크리스트</button>
      </h2>
      <div className="sub-line">
        {item.세부제품.map((s, i) => <span key={i} className="chip">{s}</span>)}
        <span style={{ marginLeft: 8 }}>출처: {item.출처}</span>
      </div>

      {onCreate && (
        <div className="jik-register">
          <span className="jr-label">이 품목으로 직접생산확인 등록:</span>
          {(item.세부제품.length ? item.세부제품 : [item.분류명.replace(/\s*\(\d+\)\s*$/, "")]).map((s, i) => (
            <button key={i} className="jr-btn"
                    onClick={() => onCreate({
                      ...(corp ? { 법인: corp } : {}),   // 위에서 고른 법인 그대로
                      유형: "직생확인",
                      대분류: item.분류명.replace(/\s*\(\d+\)\s*$/, ""),
                      소분류: s,
                      대상명: s,
                      비고: `직접생산 품목 #${item.경쟁제품번호} ${item.분류명} (${item.출처})`,
                    })}>
              + {s}
            </button>
          ))}
        </div>
      )}

      <div className="summary-cards">
        <div className="s-card need">
          <div className="lbl">필요</div>
          <div className="num">{summary.필요}</div>
        </div>
        <div className="s-card have">
          <div className="lbl">보유</div>
          <div className="num">{summary.보유}</div>
        </div>
        <div className="s-card expired">
          <div className="lbl">만료포함</div>
          <div className="num">{summary.만료포함}</div>
        </div>
        <div className="s-card miss">
          <div className="lbl">미보유</div>
          <div className="num">{summary.미보유}</div>
        </div>
        <div className="s-card contract">
          <div className="lbl">계약이용</div>
          <div className="num">{summary.계약이용}</div>
        </div>
        <div className="s-card exempt">
          <div className="lbl">교정불요</div>
          <div className="num">{summary.교정불요}</div>
        </div>
      </div>

      <div className="modal-section">
        <h3>필요 서류 (증빙)</h3>
        <EvidenceCards evi={증빙} />
      </div>

      <div className="needs-head">
        <h3>
          필요 설비
          {수정됨 && <span className="needs-edited" title="공문서 파싱분 대신 수동 지정된 목록">✎ 수동수정됨</span>}
        </h3>
        <div className="needs-actions">
          {editNeeds === null ? (
            <button className="btn-sm" onClick={() => setEditNeeds(coverage.map(c => c.필요설비).join("\n"))}>
              ✎ 필요설비 수정
            </button>
          ) : null}
          {수정됨 && editNeeds === null && (
            <button className="btn-sm ghost" onClick={restoreNeeds}>↺ 원본 복원</button>
          )}
        </div>
      </div>

      {editNeeds !== null && (
        <div className="needs-edit">
          <p className="needs-hint">공문서 매칭이 깨진 경우 직접 고치세요. 한 줄에 설비 하나. 저장하면 이 목록으로 매칭합니다.</p>
          <textarea value={editNeeds} onChange={e => setEditNeeds(e.target.value)} rows={Math.max(6, editNeeds.split("\n").length + 1)} />
          <div className="needs-edit-btns">
            <button className="btn-sm primary" onClick={saveNeeds}>저장</button>
            <button className="btn-sm" onClick={() => setEditNeeds(null)}>취소</button>
            {수정됨 && <button className="btn-sm ghost" onClick={restoreNeeds}>↺ 원본 복원</button>}
          </div>
        </div>
      )}

      {coverage.length === 0 ? (
        <div className="empty">
          이 품목엔 필요 설비 정보가 없습니다 (공문서 파싱 실패 등 — 위 "필요설비 수정"으로 직접 추가 가능).
        </div>
      ) : (
        <table className="cov-table">
          <thead>
            <tr>
              <th style={{ width: "32%" }}>필요 설비</th>
              <th style={{ width: "12%" }}>상태</th>
              <th>보유 매칭</th>
            </tr>
          </thead>
          <tbody>
            {coverage.map((c, i) => {
              const state = c.대표상태 || (c.매칭.length > 0 ? "보유"
                : c.계약이용 ? "계약" : c.교정불요 ? "면제" : "미보유");
              const rowCls = state === "지금재교정" ? "recal"
                : state === "교정임박" ? "soon"
                : state === "미보유" ? "miss"
                : state === "계약" ? "contract"
                : state === "면제" ? "exempt" : "";
              return (
                <tr key={i} className={"cov-row " + rowCls}>
                  <td>
                    <div className="cov-need">
                      {c.필요설비}
                      {c.표준명 && (
                        <span className="cov-canon">→ {c.표준명}</span>
                      )}
                    </div>
                    {c.설명 && <div className="cov-spec">{c.설명}</div>}
                  </td>
                  <td><span className={"cov-state " + (state === "지금재교정" ? "만료" : state === "교정임박" ? "주의" : state)}>{state}</span></td>
                  <td>
                    {c.매칭.length > 0 ? (
                      <div className="cov-hits">
                        {c.매칭.map(h => (
                          <div key={h.id} className="cov-hit">
                            <span className="cov-hit-main"
                                  onClick={() => onSelectEquipment(h.id)}>
                              <span>{h.대상명}</span>
                              {h.대분류 && <span className={"gun-tag " + gunLabel(h.대분류)}>{gunLabel(h.대분류)}</span>}
                              <span className="small">
                                ({h.법인}{h.식별번호 ? ` · ${h.식별번호}` : ""})
                              </span>
                              <span style={{ marginLeft: "auto" }}
                                    className={`card-status ${statusKey(h.상태)}`}
                                    data-status={h.상태}>
                                {h.상태}
                                {h.잔여일 != null && ` · ${fmtRemain(h.잔여일)}`}
                              </span>
                            </span>
                            <button className="cov-x" title="이 매칭을 이 품목에서 제외 (기존 카드 연결로 되돌릴 수 있음)"
                                    onClick={() => { if (confirm(`"${h.대상명}" 매칭을 이 품목에서 제외할까요?\n(나중에 '기존 카드 연결'로 다시 연결할 수 있습니다)`)) post("매칭제외", c.필요설비, h.대상명, item.분류명, h.id); }}>✕</button>
                          </div>
                        ))}
                      </div>
                    ) : state === "계약" ? (
                      <div className="miss-actions">
                        <span className="muted">외부 계약 이용</span>
                        <button onClick={() => del("계약이용", c.필요설비)}>해제</button>
                      </div>
                    ) : state === "면제" ? (
                      <div className="miss-actions">
                        <span className="muted">교정 불요</span>
                        <button onClick={() => del("교정불요", c.필요설비)}>해제</button>
                      </div>
                    ) : (
                      <div className="miss-actions">
                        <button className="ma-link" onClick={() => setPickFor(c)}>기존 카드 연결</button>
                        <button className="ma-new"
                                onClick={() => onCreate && onCreate({ 대상명: c.표준명 || c.필요설비, 유형: "교정" })}>
                          + 신규 작성
                        </button>
                        <button onClick={() => post("계약이용", c.필요설비)}>계약이용</button>
                        <button onClick={() => post("교정불요", c.필요설비)}>교정불요</button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      {pickFor && (
        <EquipmentPicker
          need={pickFor}
          corp={corp || null}
          onClose={() => setPickFor(null)}
          onPick={(eq) => connectEq(pickFor, eq)}
        />
      )}
    </div>
  );
}
