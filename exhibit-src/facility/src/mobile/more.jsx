/* 모바일 '더 보기' — PC 에만 있던 보기 화면을 폰에서도 연다 (2026-11-09).
 *
 * 화면마다 폰 전용판을 새로 만들지 않는다. PC 화면 부품을 폰 머리줄(뒤로가기·제목)
 * 안에 그대로 넣고, 넘치는 표는 그 칸 안에서 옆으로 밀어 본다(mobile.css .mob-pc).
 * 라벨 인쇄·엑셀·삭제처럼 책상에서 하는 일은 넣지 않는다.
 */
import React, { useEffect, useState } from "react";
import { api, errText } from "../lib/api.js";
import { PAGE_META } from "../desktop/shell.jsx";

/* 홈 '더 보기'에 뜨는 순서. list = 폰 설비 목록 모양으로 보는 갈래, 나머지는 PC 화면 */
export const MORE_PAGES = [
  ["certs", "list", "KC인증,KS인증,기타인증"],
  ["ip", "list", "지식재산"],
  ["precheck"], ["renewal"], ["recal"], ["compare"],
  ["materials"], ["docs"], ["history"],
];

export function MoreCard({ go }) {
  return (
    <section className="mob-card">
      <div className="mob-card-head"><b>더 보기</b></div>
      {MORE_PAGES.map(([key, kind, 유형들]) => (
        <button key={key} className="mob-more-row"
                onClick={() => go(kind === "list" ? "typed" : "page", { key, 유형들 })}>
          <span><b>{PAGE_META[key][0]}</b><small>{PAGE_META[key][1]}</small></span>
          <span aria-hidden>›</span>
        </button>
      ))}
    </section>
  );
}

const Back = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
       strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M19 12H5M12 19l-7-7 7-7" /></svg>
);

export function MobilePcPage({ pageKey, onBack, children }) {
  return (
    <div className="mob-screen">
      <div className="mob-bar">
        <button className="mob-icon" onClick={onBack}><Back width="22" height="22" /></button>
        <div className="mob-bar-t">{PAGE_META[pageKey][0]}</div>
      </div>
      <div className="mob-body mob-pc">{children}</div>
    </div>
  );
}

/* 인증·지식재산 — App 이 들고 있는 목록은 설비(교정)뿐이라 갈래 것을 따로 받는다 */
export function useTypedItems(유형들, showToast) {
  const [items, setItems] = useState(null);
  useEffect(() => {
    let 살아있음 = true;
    api(`/equipments?유형들=${encodeURIComponent(유형들)}&sort=대상명&order=asc&limit=500`)
      .then(r => 살아있음 && setItems(r.items || r))
      .catch(e => { showToast?.(errText(e)); 살아있음 && setItems([]); });
    return () => { 살아있음 = false; };
  }, [유형들]);
  return items;
}
