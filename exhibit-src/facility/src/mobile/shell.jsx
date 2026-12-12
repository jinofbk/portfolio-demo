/* 모바일 전용 화면 — Claude Design 시안 "Equipment Mobile" 구현.
 *
 * 왜 따로 만드나
 * --------------
 * 지금까지 모바일은 PC 화면을 좁게 눌러 놓은 것이었다. 시안은 그것과 구조가
 * 다르다 — 홈에서 '지금 조치할 것'을 먼저 보여주고, 거기서 목록·직생·시리얼로
 * 들어간다. 색만 바꿔서는 안 되고 화면 자체가 있어야 한다.
 *
 * PC 화면(app.jsx)은 건드리지 않는다. 좁은 폭일 때만 이 껍데기가 대신 그려진다.
 *
 * 데이터는 App 이 이미 불러온 것을 받아 쓴다. 목록의 검색·필터는 서버를 다시
 * 부르지 않고 받은 배열에서 거른다 — 설비가 수백 건이라 그 편이 즉시 반응한다.
 */
import React, { useEffect, useMemo, useRef, useState } from "react";
import { STATUS_COLORS, fmtDate, fmtRemain, gunLabel, 표시 } from "../lib/format.js";
import { 법인목록 } from "../lib/consts.js";
import { MobileDetail } from "./detail.jsx";
import { MobileScan } from "./scan.jsx";
import { MobileJik, MobileJikDetail } from "./jik.jsx";
import { MobileJikItems, MobileJikItem } from "./jikitems.jsx";
import { MobileSerial } from "./serial.jsx";
import { MobileCreate } from "./create.jsx";
import { MoreCard, MobilePcPage, useTypedItems } from "./more.jsx";
import { PAGE_META } from "../desktop/shell.jsx";

const 요일 = ["일", "월", "화", "수", "목", "금", "토"];

// 상태 문자열에는 괄호가 들어간다("임박(D-30)"). 그대로 class 로 쓰면 CSS 선택자가
// 깨지므로 안전한 이름으로 바꿔 쓴다. STATUS_COLORS 가 그 대응표다.
const sk = (s) => "st-" + (STATUS_COLORS[s] || "미정");

function 오늘() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} (${요일[d.getDay()]})`;
}

/* 아이콘 — 시안이 쓰는 것만. 라이브러리를 더 붙이지 않는다 */
const Icon = {
  qr: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" {...p}>
      <path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3" />
      <rect x="7" y="7" width="4" height="4" /><rect x="13" y="7" width="4" height="4" />
      <rect x="7" y="13" width="4" height="4" /><path d="M13 13h2v2h-2zM15 15h2v2h-2z" />
    </svg>
  ),
  camera: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  ),
  plus: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14" /></svg>
  ),
  back: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M19 12H5M12 19l-7-7 7-7" /></svg>
  ),
  search: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
  ),
};

/* ─── 홈 ──────────────────────────────────────────────── */
function Home({ stats, items, serialStats, jikCount, isAdmin, userName, qrBanner,
                onOpen, onCreate, onLogout, onScanHelp, go }) {
  const by = stats?.by_status || {};
  const n = (k) => by[k] || 0;

  // 곧 만료 — 아직 안 지난 것 중 가장 급한 넷. 이미 지난 것(몇 년 전 만료 포함)은
  // '곧'이 아니라 따로 '이미 만료 N건' 한 줄로 — 섞으면 10년 전 만료가 맨 위를 차지한다.
  const urgent = useMemo(() => items
    .filter(i => i.잔여일 != null && i.잔여일 >= 0)
    .sort((a, b) => a.잔여일 - b.잔여일)
    .slice(0, 4), [items]);
  const 지난 = useMemo(() => items.filter(i => i.잔여일 != null && i.잔여일 < 0).length, [items]);

  const 칸 = (라벨, 키, cls) => (
    <button className={"mob-stat " + cls} onClick={() => go("list", { st: 키 })}>
      <div className="mob-stat-n">{n(키)}</div>
      {/* 낱말 단위로만 줄바꿈 — 그냥 두면 좁은 폰에서 'D-' / '30' 으로 쪼개진다 */}
      <div className="mob-stat-l">{라벨.split(" ").map((w, i) => (
        <React.Fragment key={i}>{i > 0 && " "}<span style={{ whiteSpace: "nowrap" }}>{w}</span></React.Fragment>))}</div>
    </button>
  );

  return (
    <div className="mob-screen">
      <header className="mob-home-head">
        <div>
          <div className="mob-date">{오늘()}</div>
          <h1 className="mob-title"><span className="mob-mark" />설비관리</h1>
        </div>
        {/* 이름 버튼이 곧 로그아웃이라 무심코 누르면 바로 튕겼다 — 한 번 묻는다 */}
        <button className="mob-user" onClick={() => { if (confirm("로그아웃할까요?")) onLogout(); }}>
          {userName || "계정"}{isAdmin ? "" : " (조회)"}
        </button>
      </header>

      <div className="mob-body">
        {qrBanner}
        {/* 지금 조치 필요 — 시안의 검은 카드 */}
        <section className="mob-alert">
          <div className="mob-alert-top">
            <span>지금 조치 필요</span>
            <button onClick={() => go("list", { st: "" })}>전체 {stats?.total ?? items.length}건 →</button>
          </div>
          <div className="mob-stat-row">
            {칸("만료", "만료", "is-만료")}
            {칸("임박 D-30", "임박(D-30)", "is-임박")}
            {칸("주의 D-90", "주의(D-90)", "is-주의")}
          </div>
          <div className="mob-alert-foot">
            <span>유효 <b className="is-유효">{n("유효")}</b></span>
            <span>상시 <b>{n("상시유효")}</b></span>
            <span>미정 <b>{n("미정")}</b></span>
          </div>
        </section>

        {/* 빠른 행동 */}
        <section className="mob-actions">
          <button className="mob-act-main" onClick={onScanHelp}>
            <Icon.qr width="26" height="26" />
            <div>
              <div className="mob-act-t">QR 라벨 스캔</div>
              <div className="mob-act-s">설비 상세 바로 열기</div>
            </div>
          </button>
          <button className="mob-act" onClick={() => go("list", { st: "" })}>
            <Icon.camera width="20" height="20" />사진 추가
          </button>
          <button className="mob-act" disabled={!isAdmin} onClick={() => go("create")}>
            <Icon.plus width="20" height="20" />신규 등록
          </button>
        </section>

        {/* 곧 만료 */}
        <section className="mob-card">
          <div className="mob-card-head">
            <b>곧 만료</b>
            <button onClick={() => go("list", { st: "" })}>목록 보기 →</button>
          </div>
          {urgent.length === 0 && <div className="mob-empty">급한 항목이 없습니다</div>}
          {지난 > 0 && (
            <button className="mob-row mob-row-past" onClick={() => go("list", { st: "만료" })}>
              <div className="mob-row-main"><div className="mob-row-name">이미 만료 {지난}건</div>
                <div className="mob-row-sub"><span>폐기·재교정·정리할 것</span></div></div>
              <div className="mob-row-right"><div className="mob-row-dday st-만료">목록 →</div></div>
            </button>
          )}
          {urgent.map(it => (
            <button key={it.id} className="mob-row" onClick={() => onOpen(it.id)}>
              <span className="mob-row-bar" data-type={it.유형} />
              <div className="mob-row-main">
                <div className="mob-row-name">{it.대상명}</div>
                <div className="mob-row-sub">
                  <span className="mono">{it.관리번호 || "—"}</span><span>{it.법인}</span>
                </div>
              </div>
              <div className="mob-row-right">
                <div className={"mob-row-dday " + sk(it.상태)}>{fmtRemain(it.잔여일)}</div>
                <div className="mob-row-exp">{fmtDate(it.만료일)}</div>
              </div>
            </button>
          ))}
        </section>

        {/* 직생 · 시리얼 */}
        <section className="mob-tiles">
          <button className="mob-tile" onClick={() => go("jik")}>
            <div className="mob-tile-k is-jik"><span />직접생산 현황</div>
            <div className="mob-tile-v">경쟁제품<br />{jikCount}건</div>
            <div className="mob-tile-s">필요설비 충족 현황 보기</div>
          </button>
          <button className="mob-tile" onClick={() => go("serial")}>
            <div className="mob-tile-k is-kc"><span />KC 시리얼</div>
            <div className="mob-tile-v">발급<br /><span className="mono">{serialStats?.발급 ?? 0}</span>개</div>
            <div className="mob-tile-s">
              부착 {serialStats?.부착 ?? 0} · 출고 {serialStats?.출고 ?? 0}
            </div>
          </button>
        </section>

        <MoreCard go={go} />
      </div>
    </div>
  );
}

/* 인증·지식재산 — 폰 설비 목록 모양 그대로, 받은 갈래 것만 */
function TypedList({ 유형들, pageKey, showToast, ...rest }) {
  const items = useTypedItems(유형들, showToast);
  if (!items) return <div className="mob-screen"><div className="mob-empty">불러오는 중…</div></div>;
  return <List {...rest} items={items} title={PAGE_META[pageKey][0]} />;
}

/* ─── 설비 목록 ───────────────────────────────────────── */
function List({ items, initSt, onOpen, onScanHelp, onBack, title = "설비 목록", 보관 = {}, 보관하기 }) {
  // 상세로 들어가면 이 화면은 내려가고(스택 맨 위만 그림) 돌아올 때 새로 그려진다 —
  // 검색어·필터·스크롤을 스택 칸(보관)에 두었다가 되살린다 (2026-12-01, 폰 사진 등록 중 매번 초기화)
  const [q, setQ] = useState(보관.q ?? "");
  const [st, setSt] = useState(보관.st ?? (initSt || ""));
  const [corp, setCorp] = useState(보관.corp ?? "");
  const [byName, setByName] = useState(보관.byName ?? false);
  const [noPhoto, setNoPhoto] = useState(보관.noPhoto ?? false);   // 돌아다니며 사진 찍을 것만
  const 몸 = useRef(null);
  const y = useRef(보관.y || 0);   // 내려간 뒤(정리 시점)엔 요소가 떨어져 나가 scrollTop 이 0 — 굴릴 때마다 적어 둔다
  useEffect(() => { 보관하기?.({ q, st, corp, byName, noPhoto }); }, [q, st, corp, byName, noPhoto]);
  useEffect(() => {
    if (몸.current && y.current) 몸.current.scrollTop = y.current;
    return () => 보관하기?.({ y: y.current });
  }, []);

  const 거른것 = useMemo(() => {
    const k = q.trim().toLowerCase();
    let r = items.filter(i =>
      (!st || i.상태 === st) && (!corp || i.법인 === corp) && (!noPhoto || !i.사진수) &&
      (!k || `${i.대상명}${i.관리번호 || ""}${i.식별번호 || ""}${i.모델_규격 || ""}`
        .toLowerCase().includes(k)));
    return byName
      ? [...r].sort((a, b) => (a.대상명 || "").localeCompare(b.대상명 || "", "ko"))
      : [...r].sort((a, b) => (a.잔여일 ?? 9e9) - (b.잔여일 ?? 9e9));
  }, [items, q, st, corp, byName, noPhoto]);

  const 수 = (v) => items.filter(i => !v || i.상태 === v).length;
  const 칩 = (label, v) => (
    <button key={label} className={"mob-chip" + (st === v ? " on" : "") + (v ? " " + sk(v) : "")}
            onClick={() => setSt(st === v ? "" : v)}>
      {label}<span className="mono">{수(v)}</span>
    </button>
  );

  return (
    <div className="mob-screen">
      <div className="mob-list-head">
        <div className="mob-bar">
          <button className="mob-icon" onClick={onBack}><Icon.back width="22" height="22" /></button>
          <div className="mob-bar-t">{title} <span className="mono">{거른것.length}</span></div>
          <button className="mob-pill" onClick={() => setByName(v => !v)}>
            {byName ? "이름순" : "잔여일순"}
          </button>
        </div>
        <div className="mob-search">
          <Icon.search width="18" height="18" />
          <input value={q} onChange={e => setQ(e.target.value)}
                 placeholder="대상명 · 관리번호 · 식별번호" />
        </div>
        <div className="mob-chips">
          {칩("전체", "")}
          {칩("만료", "만료")}
          {칩("임박", "임박(D-30)")}
          {칩("주의", "주의(D-90)")}
          {칩("유효", "유효")}
          <span className="mob-chip-div" />
          {법인목록.map(c => (
            <button key={c} className={"mob-chip" + (corp === c ? " on" : "")}
                    onClick={() => setCorp(corp === c ? "" : c)}>{c}</button>
          ))}
          <span className="mob-chip-div" />
          <button className={"mob-chip" + (noPhoto ? " on" : "")} onClick={() => setNoPhoto(v => !v)}>
            사진 없음<span className="mono">{items.filter(i => !i.사진수).length}</span>
          </button>
        </div>
      </div>

      <div className="mob-body mob-list-body" ref={몸} onScroll={e => { y.current = e.currentTarget.scrollTop; }}>
        {거른것.length === 0 && <div className="mob-empty">조건에 맞는 설비가 없습니다</div>}
        {거른것.map(it => (
          <button key={it.id} className="mob-item" data-type={it.유형} onClick={() => onOpen(it.id)}>
            <span className="mob-item-bar" />
            <div className="mob-item-top">
              <div className="mob-item-main">
                <div className="mob-item-name">{it.대상명}</div>
                <div className="mob-item-ids">
                  {it.관리번호 && <span className="mob-no">{it.관리번호}</span>}
                  {it.식별번호 && <span className="mono dim">{it.식별번호}</span>}
                </div>
                <div className="mob-item-tags">
                  <span className="mob-tag">{it.법인}</span>
                  <span className="mob-tag ty">{표시(it.유형)}</span>
                  {it.대분류 && <span className="mob-tag">{gunLabel(it.대분류)}</span>}
                </div>
              </div>
              <div className="mob-item-thumb">
                {it.대표사진_id
                  ? <img src={`/photos/${it.대표사진_id}?w=96`} alt="" loading="lazy" />
                  : <span>{it.사진수 ? `사진 ${it.사진수}` : "사진 없음"}</span>}
              </div>
            </div>
            <div className="mob-item-foot">
              <span className={"mob-st " + sk(it.상태)}>{it.상태}</span>
              {it.잔여일 != null && (
                <span className={"mob-item-dday " + sk(it.상태)}>{fmtRemain(it.잔여일)}</span>
              )}
              <span className="mob-item-exp">만료 {fmtDate(it.만료일)}</span>
            </div>
          </button>
        ))}
      </div>

      <button className="mob-fab" onClick={onScanHelp} aria-label="QR 스캔">
        <Icon.qr width="24" height="24" />
      </button>
    </div>
  );
}

/* ─── 껍데기 ──────────────────────────────────────────────
 * 화면을 쌓아 두고 뒤로가기로 하나씩 벗긴다. 폰에서는 탭보다 이쪽이 자연스럽고,
 * 시안도 그렇게 움직인다. 맨 위 화면만 그리므로, 목록의 검색어·필터·스크롤은
 * 스택 칸의 f 에 보관했다가 돌아올 때 되살린다(List 의 보관·보관하기).
 */
export function MobileShell(props) {
  const [stack, setStack] = useState([{ s: "home" }]);
  const cur = stack[stack.length - 1];
  const 깊이 = useRef(1);
  깊이.current = stack.length;

  /* 폰의 뒤로가기(제스처·버튼)가 앱 밖으로 나가지 않게, 화면을 쌓을 때마다 브라우저 기록도 한 칸씩 쌓는다.
   * 뒤로가기는 언제나 history.back() → popstate 에서 스택을 그 깊이까지 벗긴다(← 버튼과 제스처가 같은 길).
   * 작성 중인 등록 화면은 window.__mobDirty 가 켜져 있으면 버릴지 묻고, 취소하면 기록을 다시 쌓는다. */
  useEffect(() => {
    window.history.replaceState({ ...(window.history.state || {}), mob: 1 }, "");
    const onPop = (e) => {
      const d = e.state?.mob || 1;
      if (d < 깊이.current && window.__mobDirty && !window.confirm("작성 중인 내용을 버릴까요?")) {
        window.history.pushState({ mob: 깊이.current }, "");
        return;
      }
      if (d < 깊이.current) window.__mobDirty = false;
      setStack(st => st.slice(0, Math.max(1, Math.min(d, st.length))));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const push = (v) => {
    window.history.pushState({ mob: 깊이.current + 1 }, "");
    깊이.current += 1;
    setStack(st => [...st, v]);
  };
  const back = () => { if (깊이.current > 1) window.history.back(); };
  const go = (s, opt) => {
    if (s === "home") { if (깊이.current > 1) window.history.go(-(깊이.current - 1)); return; }
    push({ s, ...(opt || {}) });
  };

  // QR(?eq=) 진입 — 홈 위에 상세를 한 칸 쌓아, 뒤로가기하면 홈으로
  useEffect(() => {
    if (props.openEq == null) return;
    push({ s: "detail", id: props.openEq });
    props.onOpenedEq?.();
  }, [props.openEq]);

  const onScanHelp = () => push({ s: "scan" });

  if (cur.s === "jik") {
    return (
      <MobileJik
        jikList={props.jikList}
        onBack={back}
        onOpenJik={(행) => push({ s: "jikdetail", 행 })}
        onAllItems={() => push({ s: "jikitems" })}
      />
    );
  }
  if (cur.s === "jikitems") {
    // 이미 받아 둔 품목에 '보유' 배지를 달려면 어느 경쟁제품을 갖고 있는지 알아야 한다
    const 보유번호 = new Set(
      (props.jikList || []).flatMap(j => (j.matched_items || []).map(m => m.경쟁제품번호)));
    return (
      <MobileJikItems
        보유번호={보유번호}
        showToast={props.showToast}
        onBack={back}
        onOpenItem={(품목) => push({ s: "jikitem", 품목 })}
      />
    );
  }
  if (cur.s === "jikitem") {
    return (
      <MobileJikItem
        품목={cur.품목}
        isAdmin={props.canJik}
        showToast={props.showToast}
        onBack={back}
        onOpen={(id) => push({ s: "detail", id })}
        onRegister={(품목, 세부명, 법인) => push({ s: "create", 미리채움: {
          // PC 품목 찾기의 등록 버튼과 같은 칸을 채운다 (전엔 법인이 파주, 군이 전자정보통신군으로 고정돼 들어갔다)
          법인: 법인 || "",   // 품목 화면에서 '전체' 로 두고 왔으면 비워서 등록 화면에서 고르게 한다
          대상명: 세부명, 유형: "직생확인",
          대분류: 품목.분류명.replace(/\s*\(\d+\)\s*$/, ""), 소분류: 세부명,
          모델_규격: `${품목.분류명} #${품목.경쟁제품번호}`,
        } })}
      />
    );
  }
  if (cur.s === "jikdetail") {
    return (
      <MobileJikDetail
        행={cur.행}
        showToast={props.showToast}
        onBack={back}
        onOpen={(id) => push({ s: "detail", id })}
      />
    );
  }
  if (cur.s === "serial") {
    return <MobileSerial isAdmin={props.canSerial} showToast={props.showToast} onBack={back} />;
  }
  if (cur.s === "create") {
    return (
      <MobileCreate
        미리채움={cur.미리채움}
        showToast={props.showToast}
        onBack={back}
        onCreated={(id) => {
          props.reload?.();
          // 등록 직후에는 방금 만든 것을 보고 싶다 — 등록 화면은 스택에서 뺀다
          setStack(st => [...st.slice(0, -1), { s: "detail", id }]);
        }}
      />
    );
  }
  if (cur.s === "scan") {
    return (
      <MobileScan
        items={props.items}
        showToast={props.showToast}
        onBack={back}
        onOpen={(id) => setStack(st => [...st.slice(0, -1), { s: "detail", id }])}
      />
    );
  }
  if (cur.s === "detail") {
    return (
      <MobileDetail
        id={cur.id}
        isAdmin={props.isAdmin}
        showToast={props.showToast}
        reload={props.reload}
        onBack={back}
        onJik={(m) => push(m?.item_id != null
          ? { s: "jikitem", 품목: {
              id: m.item_id, 경쟁제품번호: m.경쟁제품번호,
              분류명: m.분류명, 세부제품: m.세부제품, 출처: m.출처 } }
          // 통합 목록에서 못 찾은 품목(법령API 쪽에만 있는 등)은 목록으로 보낸다.
          // PC 화면으로 넘겨 버리면 모바일 흐름이 끊긴다.
          : { s: "jik" })}
      />
    );
  }
  const 칸 = stack.length - 1;   // 이 화면이 스택 몇 번째 칸인지 — 내려간 뒤에도 그 칸에 보관
  const 공통 = { ...props, go, onScanHelp, onOpen: (id) => push({ s: "detail", id }),
                보관: cur.f, 보관하기: (f) => setStack(st => st.map((x, j) => j === 칸 ? { ...x, f: { ...x.f, ...f } } : x)) };
  if (cur.s === "page") {
    return (
      <MobilePcPage pageKey={cur.key} onBack={back}>
        {props.renderPage?.(cur.key, 공통.onOpen)}
      </MobilePcPage>
    );
  }
  if (cur.s === "typed") {
    return <TypedList {...공통} 유형들={cur.유형들} pageKey={cur.key} onBack={back} />;
  }
  return cur.s === "list"
    ? <List {...공통} initSt={cur.st || ""} onBack={back} />
    : <Home {...공통} />;
}
