/* 직생 품목 전체 · 직생 품목 매칭 — 시안의 JIK ITEMS / JIK ITEM COVERAGE.
 *
 * 앞의 '직생 현황' 화면이 **우리가 받아 둔 직생확인**을 다룬다면, 여기는
 * **고시에 있는 경쟁제품 전부**를 훑는 곳이다. 아직 안 받은 품목을 받으려면
 * 설비가 얼마나 모자란지 미리 보는 용도다.
 *
 * 그래서 목록에 '보유' 배지를 달아 둘을 잇는다 — 이미 받은 것인지 아닌지가
 * 먼저 보여야 헛걸음을 안 한다.
 */
import { LoadError, useLoadError } from "../ui/load-error.jsx";
import React, { useEffect, useMemo, useState } from "react";
import { API_BASE, api, errText } from "../lib/api.js";

const 상태색 = {
  미보유: "st-만료", 지금재교정: "st-만료", 교정임박: "st-임박",
  미확인: "st-미정", 계약: "st-유효", 면제: "st-유효", 보유: "st-유효",
};

const Icon = {
  back: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M19 12H5M12 19l-7-7 7-7" /></svg>
  ),
  chev: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M9 18l6-6-6-6" /></svg>
  ),
  search: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" {...p}><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
  ),
};

/* 출처를 짧게 — 실제 값은 `법령API(고시2025-116)` / `중기부 고시2025-116` 두 가지다.
   칩에 그대로 넣으면 줄이 넘치므로 앞머리만 남긴다. */
const 출처짧게 = (s) => {
  const t = String(s || "");
  if (t.startsWith("법령API")) return "법령API";
  if (t.startsWith("중기부")) return "중기부 별표";
  return t.slice(0, 10) || "기타";
};

/* ─── 품목 전체 ───────────────────────────────────────── */
export function MobileJikItems({ 보유번호, onBack, onOpenItem, showToast }) {
  const { loadError, failLoad, clearLoadError, attempt, retryLoad } = useLoadError();
  const [items, setItems] = useState(null);
  const [q, setQ] = useState("");
  const [출처, set출처] = useState("");
  const [보일수, set보일수] = useState(50);  // 631건을 한 번에 그리면 폰 스크롤이 4만 px — 50건씩
  useEffect(() => { set보일수(50); }, [q, 출처]);

  useEffect(() => {
    clearLoadError();
    api("/jiksaeng/items")
      .then(r => setItems(r.items || []))
      .catch(failLoad);
  }, [attempt]);

  const 출처들 = useMemo(() => {
    const m = new Map();
    for (const it of items || []) {
      const k = 출처짧게(it.출처);
      m.set(k, (m.get(k) || 0) + 1);
    }
    return [...m.entries()];
  }, [items]);

  const 목록 = useMemo(() => {
    const k = q.trim().toLowerCase();
    return (items || []).filter(it =>
      (!출처 || 출처짧게(it.출처) === 출처) &&
      (!k || (it.분류명 || "").toLowerCase().includes(k) ||
        (it.세부제품 || []).some(s => String(s).toLowerCase().includes(k))))
      // 받아 둔(보유) 품목을 먼저 — 폰에서 여기 오는 건 대개 우리 것을 보러 올 때
      .sort((a, b) => (보유번호.has(b.경쟁제품번호) ? 1 : 0) - (보유번호.has(a.경쟁제품번호) ? 1 : 0));
  }, [items, q, 출처, 보유번호]);

  return (
    <div className="mob-screen">
      <div className="mob-list-head">
        <div className="mob-bar">
          <button className="mob-icon" onClick={onBack}><Icon.back width="22" height="22" /></button>
          <div className="mob-bar-t">직접생산 품목 전체</div>
          <div className="mono dim mob-ji-count">{목록.length}건</div>
        </div>
        <div className="mob-ji-search">
          <Icon.search width="16" height="16" />
          <input value={q} onChange={e => setQ(e.target.value)}
                 placeholder="분류명 · 세부제품 검색" />
        </div>
        <div className="mob-chips">
          <button className={"mob-chip" + (출처 === "" ? " on" : "")}
                  onClick={() => set출처("")}>
            전체<span className="mono">{items?.length ?? 0}</span>
          </button>
          {출처들.map(([k, n]) => (
            <button key={k} className={"mob-chip" + (출처 === k ? " on" : "")}
                    onClick={() => set출처(출처 === k ? "" : k)}>
              {k}<span className="mono">{n}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mob-body mob-list-body">
        {loadError ? <LoadError message={loadError} onRetry={retryLoad} /> : !items && <div className="mob-empty">불러오는 중…</div>}
        {items && 목록.length === 0 && <div className="mob-empty">검색 결과 없음</div>}
        {목록.slice(0, 보일수).map(it => (
          <button className={"mob-ji-card" + (보유번호.has(it.경쟁제품번호) ? " own" : "")}
                  key={it.id} onClick={() => onOpenItem(it)}>
            <div className="mob-ji-main">
              <div className="mob-ji-top">
                <span className="mob-jik-no mono">#{it.경쟁제품번호}</span>
                <span className="mob-ji-name">{it.분류명}</span>
                {보유번호.has(it.경쟁제품번호) && <span className="mob-ji-own">보유</span>}
              </div>
              <div className="mob-ji-subs">{(it.세부제품 || []).join(" · ") || "—"}</div>
            </div>
            <div className="mob-ji-right">
              <div className="mob-ji-src">{출처짧게(it.출처)}</div>
              <div className="mob-ji-need">필요 <span className="mono">{it.필요설비수}</span></div>
            </div>
            <Icon.chev width="18" height="18" />
          </button>
        ))}
        {목록.length > 보일수 && (
          <button className="mob-more" onClick={() => set보일수(n => n + 50)}>
            50건 더 보기 ({보일수} / {목록.length})
          </button>
        )}
      </div>
    </div>
  );
}

/* ─── 품목 매칭 ───────────────────────────────────────── */
export function MobileJikItem({ 품목, isAdmin, onBack, onOpen, onRegister, showToast }) {
  const [법인, set법인] = useState("");     // "" = 전체
  const [d, setD] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    setD(null); setErr(null);
    const q = 법인 ? `?법인=${encodeURIComponent(법인)}` : "";
    api(`/jiksaeng/items/${품목.id}/coverage${q}`)
      .then(setD).catch(e => setErr(errText(e)));
  }, [품목.id, 법인]);

  const s = d?.summary || {};
  const 필요 = s.필요 || 0;
  const 재교정 = (s.지금재교정 || 0) + (s.교정임박 || 0);
  const 보유 = Math.max(0, (s.보유 || 0) - 재교정);
  const 미보유 = s.미보유 || 0;
  const 폭 = (n) => (필요 ? `${n / 필요 * 100}%` : "0%");

  // 이름은 시안 그대로. 값은 우리 summary 의 같은 뜻 필드를 쓴다.
  // '만료포함'은 보유 중이지만 매칭 설비의 교정이 만료된 건수다 — 보유에 포함되므로
  // 보유 옆에 따로 세워야 '있긴 한데 지금은 못 쓴다'가 보인다.
  const 타일 = [
    { label: "필요", n: 필요, cls: "" },
    { label: "보유", n: s.보유 || 0, cls: "st-유효" },
    { label: "만료포함", n: s.만료포함 || 0, cls: "st-임박" },
    { label: "미보유", n: 미보유, cls: "st-만료" },
    { label: "계약이용", n: s.계약이용 || 0, cls: "st-교정" },
    { label: "교정불요", n: s.교정불요 || 0, cls: "st-상시" },
  ];

  const 한마디 = !d ? ""
    : 미보유 ? `필요 ${필요}종 중 ${미보유}종 미보유 — 등록 전 확보하거나 계약이 필요합니다`
    : 재교정 ? `필요 ${필요}종 중 ${재교정}종 재교정 필요 — 성적서를 먼저 갱신하세요`
    : `필요 ${필요}종 모두 확보됨 — 지금 신청할 수 있습니다`;

  // 근거는 '고시 원문에서 이 품목이 실린 쪽'이다. 폰에서는 hwpx 를 열 수 없으므로
  // 관보 PDF 를 그 쪽만 오려 새 창으로 띄운다 — 브라우저 뷰어가 바로 보여 준다.
  const 원문 = () => window.open(`${API_BASE}/jiksaeng/items/${품목.id}/source_pdf`, "_blank");

  return (
    <div className="mob-screen">
      <div className="mob-jd-bar">
        <button className="mob-icon" onClick={onBack}><Icon.back width="22" height="22" /></button>
        <div className="mob-jd-title">
          <div className="mob-jik-no mono">#{품목.경쟁제품번호} · {출처짧게(품목.출처)}</div>
          <div className="mob-jd-name">{품목.분류명}</div>
        </div>
        <button className="mob-pill" onClick={원문}
                title="고시 원문에서 이 품목이 실린 쪽만">고시 원문</button>
      </div>

      <div className="mob-body mob-jd-body">
        <div className="mob-ji-chips">
          {(품목.세부제품 || []).map((x, i) => <span key={i}>{x}</span>)}
          {!(품목.세부제품 || []).length && <span className="dim">세부제품 정보 없음</span>}
        </div>

        <div className="mob-ji-corp">
          <span className="dim">보유 매칭 법인</span>
          <div className="mob-seg">
            {[["", "전체"], ["파주", "파주"], ["일산", "일산"]].map(([v, l]) => (
              <button key={l} className={법인 === v ? "on" : ""}
                      onClick={() => set법인(v)}>{l}</button>
            ))}
          </div>
        </div>

        <div className="mob-card mob-jd-sum">
          <div className="mob-jd-tiles six">
            {타일.map(t => (
              <div className="mob-jd-tile" key={t.label}>
                <div className="mob-jd-tl">{t.label}</div>
                <div className={"mob-jd-tn mono " + t.cls}>{d ? t.n : "—"}</div>
              </div>
            ))}
          </div>
          <div className="mob-jik-bar">
            <span className="have" style={{ width: 폭(보유) }} />
            <span className="recal" style={{ width: 폭(재교정) }} />
            <span className="miss" style={{ width: 폭(미보유) }} />
          </div>
          <div className="mob-jd-say">{한마디 || "불러오는 중…"}</div>
        </div>

        <div>
          <div className="mob-ji-sechead">
            <div className="mob-dt-sec-t">필요 설비 <span className="mono">{필요}</span></div>
            <div className="mob-ji-hint">급한 것부터</div>
          </div>
          <div className="mob-card">
            {err && <div className="mob-jik-row dim">{err}</div>}
            {!d && !err && <div className="mob-jik-row dim">불러오는 중…</div>}
            {정렬(d?.coverage).map((x, i) => {
              const 첫 = x.매칭?.[0];
              const 색 = 상태색[x.대표상태] || "st-미정";
              return (
                <button key={i} className="mob-jik-row"
                        onClick={() => 첫 ? onOpen(첫.id)
                          : showToast("미보유 설비 — 등록하거나 계약이 필요합니다")}>
                  <span className={"mob-jik-dot " + 색} />
                  <span className="mob-jik-rn">{x.필요설비}</span>
                  <span className={"mob-jik-tag " + 색}>{x.대표상태}</span>
                  <span className="mono dim">{첫?.관리번호 || 첫?.식별번호 || "—"}</span>
                </button>
              );
            })}
            {d?.coverage?.length === 0 && (
              <div className="mob-jik-row dim">이 품목은 필요설비가 지정돼 있지 않습니다</div>
            )}
          </div>
        </div>

        <div>
          <div className="mob-dt-sec-t">이 품목으로 직접생산확인 등록</div>
          {/* 직생확인은 분류명이 아니라 **세부품명 단위**로 받는다.
              그래서 버튼도 세부제품마다 하나씩이고, 누르면 그 이름이 대상명에 들어간다. */}
          <div className="mob-ji-reg">
            {(품목.세부제품 || []).map((sub2, i) => (
              <button key={i} disabled={!isAdmin}
                      onClick={() => onRegister(품목, sub2, 법인)}>+ {sub2}</button>
            ))}
            {!(품목.세부제품 || []).length && (
              <button disabled={!isAdmin}
                      onClick={() => onRegister(품목, 품목.분류명, 법인)}>+ {품목.분류명}</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 급한 것부터 — 서버가 이 화면용으로는 정렬해 주지 않으므로 여기서 맞춘다.
   직생확인 행 기준 화면(`/jiksaeng_summary/{id}/coverage`)은 서버가 정렬한다. */
const 순서 = { 미보유: 0, 지금재교정: 1, 교정임박: 2, 미확인: 3, 계약: 4, 면제: 5, 보유: 6 };
function 정렬(rows) {
  return [...(rows || [])].sort(
    (a, b) => (순서[a.대표상태] ?? 9) - (순서[b.대표상태] ?? 9) ||
              String(a.필요설비).localeCompare(String(b.필요설비), "ko"));
}
