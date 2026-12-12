/* 데스크톱 셸 — 시안 "Equipment Desktop" 의 APP SHELL.
 *
 * 예전 PC 화면은 가로 상단바 하나에 탭 아홉 개를 늘어놓았다. 탭이 늘어날수록
 * 줄이 접히고, 어느 탭이 '매일 쓰는 것'이고 어느 탭이 '갱신철에만 쓰는 것'인지
 * 구분이 사라졌다. 시안은 그걸 왼쪽 세로 메뉴로 옮기고 세 묶음으로 나눈다.
 *
 *   상시    — 홈 · 설비 · KC 시리얼      (매일)
 *   직생 시즌 — 직생 현황 · 직생 품목 찾기 · 신규 직생 진단 · 갱신 가이드 · 재교정 차트 · 설비 비교 (갱신철)
 *   보조    — 원부자재 · 이력            (가끔)
 *
 * 메뉴는 접힌다. 접으면 아이콘만 남아 표가 넓은 화면(재교정 차트, 설비 비교)에서
 * 가로 여유가 생긴다. 접힘 여부는 브라우저에 기억시킨다 — 한번 접은 사람은
 * 계속 접어 두고 쓴다.
 *
 * 셸은 화면을 꽉 채운다(height:100vh). 안쪽 페이지가 스스로 스크롤한다.
 */
import React, { useEffect, useRef, useState } from "react";

/* 18px 선 아이콘. 라이브러리를 받지 않는다 — 사내망만 살아 있어도 떠야 한다 */
const S = (d, extra) => (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
       strokeLinecap="round" strokeLinejoin="round" width="18" height="18" {...p}>
    {d}{extra}
  </svg>
);

export const Ico = {
  home: S(<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />),
  box: S(<><path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z" /><path d="M3 7.5L12 12l9-4.5M12 12v9" /></>),
  tag: S(<><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z" /><circle cx="7.5" cy="7.5" r="1.4" /></>),
  doc: S(<><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" /><path d="M14 3v6h6" /></>),
  check: S(<><path d="M9 11l2.5 2.5L16 8" /><rect x="3" y="3" width="18" height="18" rx="3" /></>),
  chart: S(<><path d="M3 3v18h18" /><path d="M7 15l3.5-4 3 3L20 7" /></>),
  columns: S(<><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16M15 4v16" /></>),
  layers: S(<><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></>),
  clock: S(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></>),
  badge: S(<><circle cx="12" cy="9" r="5" /><path d="M8.5 13.5L7 21l5-2.5L17 21l-1.5-7.5" /></>),
  bulb: S(<><path d="M9.5 17h5M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z" /></>),
  search: S(<><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></>),
  scan: S(<><path d="M9 5H5v4M15 5h4v4M9 19H5v-4M15 19h4v-4" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>),
  chev: S(<path d="M15 18l-6-6 6-6" />),
  down: S(<path d="M6 9l6 6 6-6" />),
  plus: S(<path d="M12 5v14M5 12h14" />),
  folder: S(<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />),
};

/* 메뉴 묶음. 라벨은 옛 상단바와 같게 둔다 — 쓰던 사람이 헤매지 않게 */
export const NAV_GROUPS = [
  ["보유", [
    ["home", "홈", Ico.home],
    ["equipments", "설비", Ico.box],
    ["certs", "인증", Ico.badge],
    ["ip", "지식재산", Ico.bulb],
    ["serials", "KC 시리얼", Ico.tag],
  ]],
  ["직접생산 시즌", [
    ["jiksaeng", "직접생산 현황", Ico.doc],
    ["items", "직접생산 품목 찾기", Ico.search],
    ["precheck", "신규 직접생산 진단", Ico.scan],
    ["renewal", "갱신 가이드", Ico.check],
    ["recal", "재교정 차트", Ico.chart],
    ["compare", "설비 비교", Ico.columns],
  ]],
  ["보조", [
    ["materials", "원부자재", Ico.layers],
    ["docs", "서류 모음", Ico.folder],
    ["history", "이력", Ico.clock],
  ]],
];

/* 화면마다 머리에 띄울 제목 한 줄과 부제 한 줄.
   부제는 '이 화면이 무엇을 답해 주는가'를 적는다 — 제목만으로는 안 되는 화면이 많다 */
export const PAGE_META = {
  home: ["홈", "오늘 손봐야 할 것부터"],
  equipments: ["설비", "검사·생산설비 · 교정 만료 관리"],
  certs: ["인증", "KC · KS · ISO 등 보유 인증서"],
  ip: ["지식재산", "특허 · 디자인 · 상표 · SW 등록"],
  serials: ["KC 시리얼", "제품군별 일련번호 발급 · 라벨"],
  jiksaeng: ["직접생산 현황", "받아 둔 직접생산확인 · 고시 필요설비 대비 보유"],
  items: ["직접생산 품목 찾기", "고시 전 품목 검색 · 우리 설비로 얼마나 채워지나"],
  precheck: ["신규 직접생산 진단", "품목 여러 개를 넣으면 법인별로 될지 안 될지 · 공장 · 인력 · 설비"],
  renewal: ["갱신 가이드", "제출서류 준비 상태 · 근거 문서"],
  recal: ["재교정 차트", "앞으로 12개월 교정 만료 일정"],
  compare: ["설비 비교", "품목 간 겸용·충돌 확인"],
  materials: ["원부자재", "구매 계산서 · 1년 초과 점검"],
  docs: ["서류 모음", "품질보증서·확약서 양식 · 협력업체 · 자사 서류 내려받기"],
  history: ["이력", "누가 무엇을 언제 바꿨는지"],
};

export function DesktopShell({
  tab, setTab, 배지, userName, roleLabel, isAdmin,
  q, setQ, showNew, onNew, menuItems, onLogout, onPassword, onUsers, children,
}) {
  const [collapsed, setCollapsed] = useState(
    () => localStorage.getItem("설비_side") === "1");
  useEffect(() => { localStorage.setItem("설비_side", collapsed ? "1" : "0"); }, [collapsed]);

  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const 셸 = useRef(null);
  // 팝오버는 바깥을 누르면 닫혀야 한다 — 안 그러면 화면 어딘가에 계속 떠 있다
  useEffect(() => {
    if (!menuOpen && !userOpen) return;
    const off = (e) => {
      if (!e.target.closest?.(".dk-pop-wrap")) { setMenuOpen(false); setUserOpen(false); }
    };
    const esc = (e) => { if (e.key === "Escape") { setMenuOpen(false); setUserOpen(false); } };
    window.addEventListener("mousedown", off);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("mousedown", off); window.removeEventListener("keydown", esc); };
  }, [menuOpen, userOpen]);

  const [제목, 부제] = PAGE_META[tab] || ["설비관리", ""];

  return (
    <div className={"dk" + (collapsed ? " collapsed" : "")} ref={셸}>
      <nav className="dk-side">
        <div className="dk-brand">
          <span className="dk-dot" />
          <span className="dk-brand-t">설비관리</span>
        </div>

        <div className="dk-nav">
          {NAV_GROUPS.map(([묶음, 항목들]) => (
            <div className="dk-navgrp" key={묶음}>
              <div className="dk-navgrp-t">{묶음}</div>
              {항목들.map(([key, label, I]) => (
                <button key={key} title={label}
                        className={"dk-navi" + (tab === key ? " on" : "")}
                        onClick={() => setTab(key)}>
                  <span className="dk-navi-i"><I /></span>
                  <span className="dk-navi-t">{label}</span>
                  {배지?.[key] > 0 && (
                    <span className="dk-navi-b mono">{배지[key]}</span>
                  )}
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="dk-side-foot">
          <div className="dk-pop-wrap">
            <button className="dk-user" title={userName + " · 계정"}
                    onClick={() => { setUserOpen(v => !v); setMenuOpen(false); }}>
              <span className="dk-ava">{(userName || "?").slice(0, 1)}</span>
              <span className="dk-user-t">
                <b>{userName || "사용자"}</b>
                <em>{roleLabel}</em>
              </span>
            </button>
            {userOpen && (
              <div className="dk-pop up">
                <button onClick={() => { setUserOpen(false); onPassword(); }}>
                  <b>비밀번호 변경</b><em>10자 이상 · 다른 기기 로그인 해제</em>
                </button>
                {isAdmin && (
                  <button onClick={() => { setUserOpen(false); onUsers(); }}>
                    <b>계정 관리</b><em>계정 만들기 · 권한 체크 · 그룹 · 비밀번호 새로 발급</em>
                  </button>
                )}
                <button onClick={() => { setUserOpen(false); onLogout(); }}>
                  <b>로그아웃</b><em>{roleLabel} 계정에서 나가기</em>
                </button>
              </div>
            )}
          </div>
          <button className="dk-fold" title="메뉴 접기/펼치기"
                  onClick={() => setCollapsed(v => !v)}>
            <span className="dk-fold-i"><Ico.chev /></span>
            <span className="dk-fold-t">메뉴 접기</span>
          </button>
        </div>
      </nav>

      <div className="dk-main">
        <header className="dk-head">
          <div className="dk-head-t">{제목}</div>
          <div className="dk-head-s">{부제}</div>
          {setQ && (
            <div className="dk-search">
              <Ico.search width="16" height="16" />
              <input value={q} onChange={e => setQ(e.target.value)}
                     placeholder={tab === "certs" ? "인증명 · 모델 · 인증번호 · 기관 검색"
                       : tab === "ip" ? "명칭 · 등록번호 · 종류 검색"
                       : "설비명 · 관리번호 · 식별번호 · 모델 검색"} />
              {q && <button className="dk-search-x" title="지우기"
                            onClick={() => setQ("")}>×</button>}
            </div>
          )}

          <div className="dk-spacer" />

          <div className="dk-pop-wrap">
            <button className="dk-btn ghost" onClick={() => { setMenuOpen(v => !v); setUserOpen(false); }}>
              출력 · 내보내기<Ico.down width="14" height="14" />
            </button>
            {menuOpen && (
              <div className="dk-pop">
                {menuItems.map(m => (
                  <button key={m.label} onClick={() => { setMenuOpen(false); m.go(); }}>
                    <b>{m.label}</b><em>{m.sub}</em>
                  </button>
                ))}
              </div>
            )}
          </div>

          {showNew && (
            <button className="dk-btn accent" onClick={onNew}>
              <Ico.plus width="14" height="14" />신규 등록
            </button>
          )}
        </header>

        {children}
      </div>
    </div>
  );
}
