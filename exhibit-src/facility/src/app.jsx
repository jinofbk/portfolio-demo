/* 설비관리 — React 화면.
 *
 * 예전에는 브라우저가 babel-standalone 으로 이 파일을 그때그때 컴파일했다.
 * 지금은 esbuild 가 미리 묶어 frontend/dist/app.js 로 내보낸다 (`npm run build`).
 *
 * 페이지 (state 기반 view 전환, 라우터 없음):
 *  - 메인: 필터 + 카드 그리드
 *  - 모달: 상세 (사진/매칭/수정)
 *  - 모달: 신규 등록
 */
// App 은 main.jsx 가 화면에 붙인다. 이 파일은 화면 조각만 내보낸다.

import { LoadError, useLoadError } from "./ui/load-error.jsx";
import React, { useState, useEffect, useCallback } from "react";
import { api, errText, loadFail } from "./lib/api.js";
import { STATUS_COLORS } from "./lib/format.js";
import { useTopOnOpen } from "./lib/hooks.js";
import { DocumentModal } from "./pages/document.jsx";
import { CreateModal, EquipmentModal } from "./pages/equipment.jsx";
import { HistoryPage } from "./pages/history.jsx";
import { MobileShell } from "./mobile/shell.jsx";
import { MobileLogin } from "./mobile/login.jsx";
import { JiksaengPage } from "./pages/jiksaeng.jsx";
import { LabelModal } from "./pages/label.jsx";
import { MaterialsPage } from "./pages/materials.jsx";
import { SubmitDocsPage } from "./pages/submitdocs.jsx";
import { SerialPage } from "./pages/serial/index.jsx";
import { DesktopShell } from "./desktop/shell.jsx";
import { DeskHome } from "./desktop/home.jsx";
import { DeskList, 갈래정의 } from "./desktop/list.jsx";
import { DeskJik } from "./desktop/jik.jsx";
import { DeskRenewal } from "./desktop/renewal.jsx";
import { DeskCompare } from "./desktop/compare.jsx";
import { DeskRecal } from "./desktop/recal.jsx";
import { DeskPrecheck } from "./desktop/precheck.jsx";

// ──────────────────────────────────────────────────────────
// 메인 앱
// ──────────────────────────────────────────────────────────

/* 좁은 폭인가 — 폭이 바뀌면 다시 알려준다(가로/세로 회전, 창 크기 변경).
 * 서버가 아니라 화면으로만 판단한다. 태블릿을 가로로 들면 PC 화면이 낫다.
 * 760px: 폴드 펼침(약 690px)이 PC 화면을 받아 왼쪽 메뉴에 표가 밀렸다(11/08).
 * 터치 + 높이 500 이하: 폰을 가로로 눕힌 것(약 832×384) — 태블릿은 높이가 커서 빠진다.
 * CSS 의 폰 @media 도 같은 조건이다 — 바꾸면 styles/*.css 도 같이. */
const MOBILE_Q = "(max-width: 760px), ((pointer: coarse) and (max-height: 500px))";
function useIsMobile() {
  const [is, setIs] = useState(
    () => typeof window !== "undefined" && window.matchMedia(MOBILE_Q).matches);
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_Q);
    const on = (e) => setIs(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return is;
}

export function App() {
  const isMobile = useIsMobile();
  // 첫 화면은 홈 — 목록부터 보여주면 "그래서 오늘 뭘 해야 하나"를 매번 사용자가 찾아야 한다.
  // (폰은 MobileShell 이 home/equipments 두 값을 모두 자기 화면으로 받는다)
  const [tab, setTab] = useState("home");
  const [jikInit, setJikInit] = useState(null);   // 홈에서 고른 직생 품목 → 직생 현황 화면의 초기 선택
  const [items, setItems] = useState([]);
  // 지금 담긴 목록이 **어느 갈래 것인지**. 갈래를 바꾸면 새 응답이 오기 전까지
  // 앞 갈래 목록이 남아 있어서, 이게 없으면 화면이 잠깐 엉뚱한 판단을 한다.
  const [itemsTab, setItemsTab] = useState(null);
  const [total, setTotal] = useState(0);
  const [stats, setStats] = useState(null);
  const [jikSummary, setJikSummary] = useState({}); // id → {summary, matched_items}
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    법인: "",
    유형: "",
    대분류: "",
    제품군: "",
    소분류: "",
    용도: "",
    상태: "",
    사용상태: "",
    외주계약: "",
    q: "",
  });
  const [qInput, setQInput] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setFilters(f => (f.q === qInput ? f : { ...f, q: qInput })), 250);
    return () => clearTimeout(t);
  }, [qInput]);

  const [sort, setSort] = useState(() => localStorage.getItem("설비_sort") || "만료일");
  const [order, setOrder] = useState(() => localStorage.getItem("설비_order") || "asc");
  useEffect(() => { localStorage.setItem("설비_sort", sort); }, [sort]);
  useEffect(() => { localStorage.setItem("설비_order", order); }, [order]);

  // 설비 모달 네비게이션 스택 — 직생↔설비 점프 시 '뒤로가기' 지원
  // 새로 열기=스택 초기화, 점프=push, 닫기(ESC/바깥/×)=한 단계 pop
  const [eqStack, setEqStack] = useState([]);
  const [qrEq, setQrEq] = useState(null);  // 폰 QR 진입 — MobileShell 이 받아 상세로 연다
  const selectedId = eqStack.length ? eqStack[eqStack.length - 1] : null;
  const openEquipment = (id) => setEqStack([id]);          // 카드·목록·페이지에서 새로 열기
  const pushEquipment = (id) => setEqStack(s => [...s, id]); // 모달 안에서 다른 설비로 점프
  const backEquipment = () => setEqStack(s => s.slice(0, -1)); // 한 단계 뒤로 (비면 닫힘)
  const [creating, setCreating] = useState(false);
  const [docItemId, setDocItemId] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [certBulk, setCertBulk] = useState(false);
  const [labeling, setLabeling] = useState(false);   // false | true | [id,…] (골라 놓은 설비)
  const [changingPw, setChangingPw] = useState(false);
  const [managingUsers, setManagingUsers] = useState(false);
  const [toast, setToast] = useState("");
  const [netDown, setNetDown] = useState(false);   // 서버에 못 닿는 상태
  const [me, setMe] = useState(undefined);   // undefined=확인중 / null=미로그인 / {…}=로그인
  // 모바일 홈의 KC 시리얼 타일에만 쓰는 값이라 그때만 부른다
  const [serialStats, setSerialStats] = useState(null);
  // 통신이 끊기면 각 화면은 데이터가 없어 '불러오는 중…'에 머문다.
  // 그 상태로 두면 사용자가 원인을 알 수 없으므로 상단에 안내를 띄운다.
  useEffect(() => {
    const down = () => setNetDown(true);
    const up = () => setNetDown(false);
    const 실패 = (e) => { setToast(e.detail); setTimeout(() => setToast(""), 4000); };
    window.addEventListener("app-loadfail", 실패);
    window.addEventListener("app-netdown", down);
    window.addEventListener("app-netup", up);
    window.addEventListener("offline", down);
    window.addEventListener("online", up);
    return () => {
      window.removeEventListener("app-loadfail", 실패);
      window.removeEventListener("app-netdown", down);
      window.removeEventListener("app-netup", up);
      window.removeEventListener("offline", down);
      window.removeEventListener("online", up);
    };
  }, []);
  useEffect(() => {
    api("/auth/me").then(d => setMe(d.로그인 ? d : null)).catch(() => setMe(null));
    const onOut = () => setMe(null);
    window.addEventListener("app-unauthorized", onOut);
    return () => window.removeEventListener("app-unauthorized", onOut);
  }, []);
  const userName = me ? me.이름 : "";
  // 권한은 항목별 체크 (scripts/perms.py). 보기는 누구나, 고치기는 그 화면 묶음의 항목이 있어야 한다.
  // 아래 화면들의 isAdmin 칸에는 '그 화면을 고칠 수 있나'를 넣는다.
  const 권한 = (me && me.권한) || [];
  const can = (k) => 권한.includes(k);
  const isAdmin = can("w_equip");                       // 설비·인증·지식재산
  const 고칠수있음 = 권한.some(k => k.startsWith("w_"));  // 하나도 없으면 조회 전용 화면 꾸밈
  // QR/링크 진입: ?eq={id} → 그 설비 상세를 연다.
  // 미로그인 상태로 스캔해 들어오는 경우가 많으므로(폰), 로그인이 끝난 뒤에 연다.
  useEffect(() => {
    if (!me) return;
    const q = new URLSearchParams(window.location.search).get("eq");
    if (q && /^\d+$/.test(q)) {
      // 폰은 PC 편집 창(삭제 버튼 포함) 말고 모바일 상세로 — 현장에서 라벨 QR 을 찍는 쪽이 폰이다
      if (isMobile) { setTab("home"); setQrEq(Number(q)); }
      else setEqStack([Number(q)]);
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, [me]);

  // 토스트
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  // 데이터 로드
  const reload = useCallback(async () => {
    if (!me) return;                    // 로그인 전에는 조회하지 않음
    setLoading(true); setError(null);
    try {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([k, v]) => v && params.set(k, v));
      // 목록 갈래(설비/인증/지식재산)마다 담는 유형이 다르다. 한 화면에 여러
      // 유형을 담아야 해서 `유형` 이 아니라 `유형들` 로 보낸다.
      const 갈래 = 갈래정의[tab];
      if (갈래) params.set("유형들", 갈래.유형들);
      params.set("sort", sort);
      params.set("order", order);
      params.set("limit", "500");
      const [eq, st, jik] = await Promise.all([
        api(`/equipments?${params}`),
        api(`/stats`),
        api(`/jiksaeng_summary`),
      ]);
      setItems(eq.items);
      setItemsTab(tab);
      setTotal(eq.total);
      setStats(st);
      setJikSummary(Object.fromEntries(jik.items.map(x => [x.id, x])));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [filters, sort, order, me, tab]);

  useEffect(() => { reload(); }, [reload]);

  useEffect(() => {
    if (!me || !isMobile) return;
    api("/serials/stats").then(d => setSerialStats(d.상태별 || {})).catch(loadFail("KC 시리얼 현황"));
  }, [me, isMobile]);

  const statusKey = (s) => STATUS_COLORS[s] || "미정";

  // 메뉴 옆 숫자 — 갈래마다 자기 것만 센다. 예전엔 '설비' 옆에 전체 만료+임박을
  // 띄웠는데, 거기엔 만료일이 아예 없는 특허·ISO 까지 섞여 있었다.
  const 갈래배지 = React.useMemo(() => {
    const g = stats?.by_갈래상태 || {};
    const 급한 = (d) => (d?.["만료"] || 0) + (d?.["임박(D-30)"] || 0);
    return { equipments: 급한(g["설비"]), certs: 급한(g["인증"]), ip: 급한(g["지식재산"]) };
  }, [stats]);
  const 로그아웃 = async () => {
    try { await api("/auth/logout", { method: "POST" }); } catch (e) {}
    setMe(null);
  };

  // 실물 라벨에 구운 주소와 지금 서버 주소가 다르면 그 QR 은 전부 안 열린다.
  // 현장에서 스캔 실패로 알게 되기 전에 여기서 먼저 잡는다.
  // 닫으면 그 주소 쌍(라벨→지금)에 대해서만 숨긴다 — 주소가 또 바뀌면 다시 뜬다.
  const qr = stats?.qr;
  const qrKey = qr ? `${qr.라벨주소}>${qr.현재주소}` : "";
  const [qrHidden, setQrHidden] = useState(() => {
    try { return localStorage.getItem("qrBannerHidden") || ""; } catch (e) { return ""; }
  });
  const qrBanner = (qr && !qr.일치 && qrHidden !== qrKey) ? (
    <div className="qr-banner">
      <button className="qr-close" aria-label="닫기" onClick={() => {
        try { localStorage.setItem("qrBannerHidden", qrKey); } catch (e) {}
        setQrHidden(qrKey);
      }}>×</button>
      <b>QR 라벨 주소가 서버와 다릅니다</b>
      <span className="qr-cmp">
        라벨 <code>{qr.라벨주소}</code> → 지금 <code>{qr.현재주소}</code>
      </span>
      <span className="qr-why">
        서버 IP 가 바뀌어 이미 붙인 QR 이 열리지 않습니다.
        공유기에서 이전 주소로 되돌리거나, 라벨을 다시 뽑아 붙여야 합니다.
      </span>
    </div>
  ) : null;

  const netBanner = netDown ? (
    <div className="net-banner">
      <span className="net-dot"></span>
      서버에 연결할 수 없습니다 — Wi-Fi·VPN 연결이나 서버 상태를 확인하세요
      <button className="btn-sm" onClick={() => window.location.reload()}>다시 시도</button>
    </div>
  ) : null;

  if (me === undefined) return (
    <>{netBanner}<div className="loading" style={{ padding: 60 }}>확인 중…</div></>
  );
  if (me === null) return (
    <>{netBanner}{isMobile
      ? <MobileLogin onLogin={setMe} />
      : <LoginView onLogin={setMe} />}</>
  );

  return (
    <>
    {netBanner}
    {!isMobile && qrBanner}
    <div className={"app " + (고칠수있음 ? "" : "role-viewer ") + (isMobile ? "" : "app-dk")}>
      {isMobile && (tab === "home" || tab === "equipments") ? (
        <MobileShell
          qrBanner={qrBanner}
          openEq={qrEq}
          onOpenedEq={() => setQrEq(null)}
          items={items}
          stats={stats}
          serialStats={serialStats}
          jikCount={items.filter(i => i.유형 === "직생확인").length}
          jikList={Object.values(jikSummary)}
          isAdmin={isAdmin}
          canJik={can("w_jik")}
          canSerial={can("w_serial")}
          userName={userName}
          onOpen={openEquipment}
          onCreate={() => setCreating(true)}
          onLogout={로그아웃}
          showToast={showToast}
          reload={reload}
          renderPage={(key, onOpen) => {
            // PC 화면 부품을 폰 껍데기 안에 그대로 — 설비를 누르면 폰 상세로 간다
            const 문서 = (itemId) => setDocItemId(itemId);
            const jl = Object.values(jikSummary);
            return key === "precheck" ? <DeskPrecheck isAdmin={can("w_jik")} userName={userName} onOpenEquipment={onOpen}
                                                      onOpenDoc={문서} showToast={showToast} />
              : key === "renewal" ? <DeskRenewal jikList={jl} onOpenDoc={문서} showToast={showToast} isAdmin={can("w_docs")} />
              : key === "recal" ? <DeskRecal jikList={jl} onSelectEquipment={onOpen} statusKey={statusKey} showToast={showToast} />
              : key === "compare" ? <DeskCompare showToast={showToast} onSelectEquipment={onOpen} onOpenDoc={문서} />
              : key === "materials" ? <MaterialsPage showToast={showToast} />
              : key === "docs" ? <SubmitDocsPage showToast={showToast} canEdit={can("w_docs")} />
              : key === "history" ? <HistoryPage onSelectEquipment={onOpen} isAdmin={isAdmin} onRestored={reload} />
              : null;
          }}
        />
      ) : (
      <DesktopShell
        tab={tab}
        setTab={(t) => {
          // 다른 화면에 갔다 오면 '임박만 보기' 같은 게 걸린 줄 모르고 헤매게 된다
          if (t !== tab) setFilters(f => (f.상태 ? { ...f, 상태: "" } : f));
          if (t !== "jiksaeng") setJikInit(null);
          // 갈래가 바뀌면 정렬도 그 갈래 기본값으로 — 지식재산엔 만료일이 없어
          // '만료일순' 이 그대로 남으면 아무 순서도 아닌 목록이 된다
          const g = 갈래정의[t];
          if (g && g.기본정렬 !== sort) { setSort(g.기본정렬); setOrder("asc"); }
          setTab(t);
        }}
        배지={갈래배지}
        userName={userName}
        roleLabel={(me && me.그룹이름) || "조회 전용"}
        isAdmin={can("users")}
        q={qInput}
        setQ={(tab === "home" || 갈래정의[tab])
          ? (v) => { setQInput(v); if (v && tab === "home") setTab("equipments"); }
          : null}
        showNew={isAdmin && (tab === "home" || 갈래정의[tab])}
        onNew={() => setCreating(true)}
        menuItems={[
          { label: "라벨 인쇄", sub: "네임태그 · 관리카드 · 자산물표", go: () => setLabeling(true) },
          { label: "엑셀 내보내기", sub: "시트 · 컬럼 골라서", go: () => setExporting(true) },
          ...(can("w_equip") ? [{ label: "성적서 한꺼번에 올리기", sub: "PDF 번호를 읽어 설비에 붙임", go: () => setCertBulk(true) }] : []),
          { label: "이 화면 인쇄", sub: "보이는 그대로 종이로", go: () => window.print() },
        ]}
        onLogout={로그아웃}
        onPassword={() => setChangingPw(true)}
        onUsers={() => setManagingUsers(true)}
      >
        {tab === "home" ? (
          <DeskHome
            stats={stats}
            jikList={Object.values(jikSummary)}
            onOpen={openEquipment}
            onGo={(t, id) => { setJikInit(id ?? null); setTab(t); }}
            onPickStatus={(s) => { setFilters(f => ({ ...f, 상태: s })); setTab("equipments"); }}
          />
        ) : 갈래정의[tab] ? (
          <DeskList
            갈래={tab}
            데이터갈래={itemsTab}
            items={items}
            total={total}
            loading={loading}
            error={error}
            filters={filters}
            setFilters={setFilters}
            sort={sort}
            setSort={setSort}
            order={order}
            setOrder={setOrder}
            stats={stats}
            jikSummary={jikSummary}
            onOpen={openEquipment}
            onLabels={(ids) => setLabeling(ids)}
            reload={reload}
            showToast={showToast}
            isAdmin={isAdmin}
          />
        ) : tab === "jiksaeng" ? (
          <DeskJik
            jikList={Object.values(jikSummary)}
            initialId={jikInit}
            onOpenEquipment={openEquipment}
            onOpenDoc={(itemId) => setDocItemId(itemId)}
            onGo={setTab}
            showToast={showToast}
          />
        ) : tab === "precheck" ? (
          <DeskPrecheck isAdmin={can("w_jik")} userName={userName} onOpenEquipment={openEquipment}
                        onOpenDoc={(itemId) => setDocItemId(itemId)} showToast={showToast} />
        ) : tab === "renewal" ? (
          <DeskRenewal
            jikList={Object.values(jikSummary)}
            onOpenDoc={(itemId) => setDocItemId(itemId)}
            onGo={setTab}
            showToast={showToast}
            isAdmin={can("w_docs")}
          />
        ) : tab === "recal" ? (
          <DeskRecal jikList={Object.values(jikSummary)} onSelectEquipment={openEquipment}
                     statusKey={statusKey} showToast={showToast} />
        ) : tab === "serials" ? (
          <div className="dk-scroll"><SerialPage showToast={showToast} isAdmin={can("w_serial")} /></div>
        ) : tab === "materials" ? (
          <div className="dk-scroll"><MaterialsPage showToast={showToast} /></div>
        ) : tab === "docs" ? (
          <div className="dk-scroll"><SubmitDocsPage showToast={showToast} canEdit={can("w_docs")} /></div>
        ) : tab === "compare" ? (
          <DeskCompare showToast={showToast} onSelectEquipment={openEquipment}
                       onOpenDoc={(itemId) => setDocItemId(itemId)} />
        ) : tab === "history" ? (
          <div className="dk-scroll"><HistoryPage onSelectEquipment={openEquipment} isAdmin={isAdmin} onRestored={reload} /></div>
        ) : (
          <div className="dk-scroll">
            <JiksaengPage
              onSelectEquipment={openEquipment}
              onOpenDoc={(itemId) => setDocItemId(itemId)}
              statusKey={statusKey}
              showToast={showToast}
              onCreate={(prefill) => setCreating(prefill || true)}
            />
          </div>
        )}
      </DesktopShell>
      )}
      {selectedId && (
        <EquipmentModal
          id={selectedId}
          depth={eqStack.length}
          onClose={backEquipment}
          onUpdated={() => { reload(); showToast("저장됨"); }}
          onDeleted={() => { backEquipment(); reload(); showToast("삭제됨"); }}
          onJump={pushEquipment}
          onOpenDoc={(itemId) => setDocItemId(itemId)}
          onCreate={(prefill) => setCreating(prefill || true)}
          showToast={showToast}
          statusKey={statusKey}
        />
      )}
      {docItemId != null && (
        <DocumentModal
          itemId={docItemId}
          onClose={() => setDocItemId(null)}
          showToast={showToast}
        />
      )}
      {creating && (
        <CreateModal
          initial={typeof creating === "object" ? creating : null}
          onClose={() => setCreating(false)}
          onCreated={() => { setCreating(false); reload(); showToast("등록됨"); }}
          showToast={showToast}
        />
      )}
      {certBulk && <CertBulkModal onClose={() => setCertBulk(false)} showToast={showToast} />}
      {exporting && (
        <ExportModal onClose={() => setExporting(false)} showToast={showToast} />
      )}
      {labeling && (
        <LabelModal onClose={() => setLabeling(false)} showToast={showToast}
                    initCorp={Array.isArray(labeling) ? "" : filters.법인}
                    initIds={Array.isArray(labeling) ? labeling : null} />
      )}
      {changingPw && (
        <PasswordModal onClose={() => setChangingPw(false)} showToast={showToast}
                       userName={userName} />
      )}
      {managingUsers && <UsersModal onClose={() => setManagingUsers(false)} />}
      {toast && <div className="toast">{toast}</div>}
    </div>
    </>
  );
}

// ──────────────────────────────────────────────────────────
// 접속자 이름 입력 (변경 이력 기록용) — 첫 접속 시 필수
// ──────────────────────────────────────────────────────────

// ──────────────────────────────────────────────────────────
// 교정성적서 PDF 여러 장을 한꺼번에 — 먼저 어디에 붙을지 보여 주고, 확인하면 붙인다.
// 판정은 서버(/equipments/certs/bulk): PDF 1쪽의 성적서 번호가 설비의 번호와 정확히 같을 때만.
function CertBulkModal({ onClose, showToast }) {
  const [files, setFiles] = useState([]);
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const send = async (apply) => {
    const fd = new FormData();
    files.forEach(f => fd.append("files", f));
    if (apply) fd.append("apply", "1");
    setBusy(true); setErr("");
    try {
      const r = await api("/equipments/certs/bulk", { method: "POST", body: fd });
      setRes(r);
      if (apply) showToast && showToast(`성적서 ${r.저장}개를 붙였습니다`);
    } catch (e) { setErr(errText(e)); }
    setBusy(false);
  };
  const 설비 = e => `${e.법인} ${e.관리번호 || "-"} ${e.대상명}${e.식별번호 ? ` (${e.식별번호})` : ""}`;
  const 묶음 = (제목, 줄, 설명) => (
    <div style={{ marginTop: 14 }}>
      <b>{제목} {줄.length}건</b>{설명 ? <span className="id-line" style={{ marginLeft: 8 }}>{설명}</span> : null}
      {줄.length > 0 && <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>{줄.map((t, i) => <li key={i}>{t}</li>)}</ul>}
    </div>
  );
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal modal-export" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>성적서 한꺼번에 올리기</h2>
        <div className="id-line">교정성적서 PDF 를 여러 장 고르면, 1쪽의 성적서 번호가 설비에 적힌 번호와 정확히 같은 설비에 붙입니다.
          먼저 어디에 붙을지 보여 줍니다.</div>
        <input type="file" accept="application/pdf,.pdf" multiple style={{ marginTop: 12 }}
               onChange={e => { setFiles([...e.target.files]); setRes(null); setErr(""); }} />
        {err && <div className="id-line" style={{ color: "var(--danger, #c00)", marginTop: 8 }}>{err}</div>}
        {res && (
          <div>
            {묶음(res.적용 ? "붙였음" : "붙일 것", res.붙임.map(x => `${x.성적서번호} → ${설비(x.설비)} ← ${x.파일}`))}
            {묶음("번호가 다르고 기기번호만 맞음", res.새것.map(x => `${x.성적서번호} (설비에는 ${x.설비.증빙_성적서번호 || "없음"}) ${설비(x.설비)} ← ${x.파일}`),
              "새 성적서일 수 있음. 설비의 성적서 번호와 만료일을 먼저 고친 뒤 다시 올리세요")}
            {묶음("번호는 맞는데 기기번호가 다름", res.충돌.map(x => `${x.성적서번호} 기기번호 ${x.기기번호} · ${설비(x.설비)} ← ${x.파일}`), "안 붙임")}
            {묶음("글자를 못 읽음", res.스캔, "스캔본입니다. 그 설비 화면에서 직접 올리세요")}
          </div>
        )}
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>닫기</button>
          {(!res || res.적용)
            ? <button className="btn primary" disabled={busy || !files.length || (res && res.적용)} onClick={() => send(false)}>
                {busy ? "읽는 중…" : files.length ? `${files.length}개 확인하기` : "PDF 를 고르세요"}</button>
            : <button className="btn primary" disabled={busy || !res.붙임.length} onClick={() => send(true)}>
                {busy ? "붙이는 중…" : res.붙임.length ? `${res.붙임.length}건 붙이기` : "붙일 것이 없습니다"}</button>}
        </div>
      </div>
    </div>
  );
}

// 엑셀 내보내기 모달 (시트·컬럼 선택)
// ──────────────────────────────────────────────────────────

// ──────────────────────────────────────────────────────────
// 로그인 — 관리자(전체 조작) / 조회용(읽기 전용)
// ──────────────────────────────────────────────────────────

function LoginView({ onLogin }) {
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!id || !pw) { setErr("아이디와 비밀번호를 입력하세요"); return; }
    setBusy(true); setErr("");
    try {
      const me = await api("/auth/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 아이디: id, 비밀번호: pw }),
      });
      onLogin(me);
    } catch (e) {
      setErr(/429/.test(e.message)
        ? "로그인 시도가 많습니다. 잠시 후 다시 시도하세요"
        : /401/.test(e.message)
          ? "아이디 또는 비밀번호가 올바르지 않습니다"
          : e.message);
    } finally { setBusy(false); }
  };
  const onKey = (e) => { if (e.key === "Enter") submit(); };

  return (
    /* 시안의 로그인은 좌우로 갈린다. 왼쪽 어두운 면이 "이 앱이 무엇인지"를
       말하고, 오른쪽은 입력만 남긴다. 사내 사람만 쓰는 앱이라 홍보 문구는
       필요 없지만, 두 법인·세 갈래(직생·교정·인증)를 한 곳에서 본다는 것은
       처음 쓰는 사람에게 한 번은 알려 줘야 한다. */
    <div className="dklog">
      <div className="dklog-l">
        <span className="dklog-ring a" /><span className="dklog-ring b" />
        <div className="dklog-brand"><span className="dk-dot" />설비관리</div>
        <div className="dklog-say">
          <div className="dklog-h">직접생산 · 교정 · 인증<br />한 장부에서.</div>
          <div className="dklog-p">
            파주·일산 두 법인의 검사·생산설비, 직접생산확인 증명, KC·KS 인증과
            만료 일정을 통합 관리합니다.
          </div>
        </div>
        <div className="dklog-v mono">울림음향 · 사내 전용 · v3 PC</div>
      </div>

      <div className="dklog-r">
        <div className="dklog-form">
          <div className="dklog-t">로그인</div>

          <label className="dklog-f">
            <span>아이디</span>
            <input autoFocus value={id} autoComplete="username" autoCapitalize="none"
                   autoCorrect="off" spellCheck={false}
                   onChange={e => setId(e.target.value)} onKeyDown={onKey} />
          </label>

          <label className="dklog-f">
            <span>비밀번호</span>
            <input type={show ? "text" : "password"} value={pw}
                   autoComplete="current-password" autoCapitalize="none"
                   autoCorrect="off" spellCheck={false}
                   onChange={e => setPw(e.target.value)} onKeyDown={onKey} />
            <button type="button" className="dklog-eye" tabIndex={-1}
                    onClick={() => setShow(s => !s)}>{show ? "숨기기" : "보기"}</button>
          </label>

          {err && <div className="dklog-err">{err}</div>}
          <button className="dklog-go" disabled={busy} onClick={submit}>
            {busy ? "확인 중…" : "로그인"}
          </button>
          <div className="dklog-foot">계정 문의는 관리자에게</div>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// 비밀번호 변경 — 본인 계정. 조회 계정도 자기 것은 바꿀 수 있다
// ──────────────────────────────────────────────────────────

const PW_MIN = 10;

function PasswordModal({ onClose, showToast, userName }) {
  const [cur, setCur] = useState("");
  const [nw, setNw] = useState("");
  const [nw2, setNw2] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  // 화면에서 바로 보이는 규칙 — 서버도 같은 규칙으로 다시 검사한다
  const rules = [
    { ok: nw.length >= PW_MIN, txt: `${PW_MIN}자 이상` },
    { ok: nw !== "" && !/^\d+$/.test(nw), txt: "숫자만은 안 됨 (영문·기호 섞기)" },
    { ok: nw !== "" && nw !== cur, txt: "지금 쓰는 것과 다르게" },
    { ok: nw !== "" && nw === nw2, txt: "확인란과 일치" },
  ];
  const ready = cur !== "" && rules.every(r => r.ok);

  const submit = async () => {
    if (!ready || busy) return;
    setBusy(true); setErr("");
    try {
      const r = await api("/auth/password", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 현재비밀번호: cur, 새비밀번호: nw }),
      });
      showToast(r.끊긴세션
        ? `비밀번호 변경됨 — 다른 기기 ${r.끊긴세션}곳은 로그아웃됐습니다`
        : "비밀번호가 변경되었습니다");
      onClose();
    } catch (e) {
      setErr(errText(e));
    } finally { setBusy(false); }
  };
  const onKey = (e) => { if (e.key === "Enter") submit(); };

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal pw-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>비밀번호 변경</h2>
        <div className="id-line">{userName} 계정</div>

        <div className="pw-form">
          <label>현재 비밀번호</label>
          <input type={show ? "text" : "password"} value={cur} autoFocus
                 autoComplete="current-password" autoCapitalize="none"
                 autoCorrect="off" spellCheck={false}
                 onChange={e => setCur(e.target.value)} onKeyDown={onKey} />

          <label>새 비밀번호</label>
          <input type={show ? "text" : "password"} value={nw}
                 autoComplete="new-password" autoCapitalize="none"
                 autoCorrect="off" spellCheck={false}
                 onChange={e => setNw(e.target.value)} onKeyDown={onKey} />

          <label>새 비밀번호 확인</label>
          <input type={show ? "text" : "password"} value={nw2}
                 autoComplete="new-password" autoCapitalize="none"
                 autoCorrect="off" spellCheck={false}
                 onChange={e => setNw2(e.target.value)} onKeyDown={onKey} />

          <label className="pw-show">
            <input type="checkbox" checked={show}
                   onChange={e => setShow(e.target.checked)} />
            입력한 비밀번호 보기
          </label>

          <ul className="pw-rules">
            {rules.map((r, i) => (
              <li key={i} className={r.ok ? "ok" : ""}>{r.ok ? "✓" : "·"} {r.txt}</li>
            ))}
          </ul>
        </div>

        {err && <div className="pw-err">{err}</div>}
        <p className="pw-note">
          바꾸면 <b>다른 기기의 로그인은 모두 끊깁니다</b> — 지금 쓰는 이 기기만
          그대로 유지됩니다. 비밀번호는 되돌려볼 수 없는 형태(해시)로만 저장되므로
          잊어버리면 관리자가 새로 발급해야 합니다.
        </p>

        <div className="modal-actions">
          <button className="btn" onClick={onClose}>취소</button>
          <button className="btn primary" disabled={!ready || busy} onClick={submit}>
            {busy ? "변경 중…" : "변경"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// 계정 관리 — '계정 관리' 권한. 만들기 · 그룹 · 권한 체크 · 사용 중지 · 비밀번호 새로 발급
// 권한은 항목별 체크다. 그룹 = 항목 묶음에 이름을 붙인 것, 사람마다 그룹을 고르고 필요하면 그 사람만 따로 체크한다.
// ──────────────────────────────────────────────────────────

function UsersModal({ onClose }) {
  const [rows, setRows] = useState(null);
  const [meta, setMeta] = useState(null);       // {항목: [{key, 이름, 설명}], 그룹: [{key, label, perms, n}]}
  const [draft, setDraft] = useState([]);       // 그룹 표에서 고치는 중인 값 (저장 전)
  const [fresh, setFresh] = useState({ label: "", perms: [] });   // 새 그룹 줄
  const [open, setOpen] = useState(null);       // 권한 체크 칸을 펼친 계정 id
  const [err, setErr] = useState("");
  const [given, setGiven] = useState(null);     // {아이디, pw} — 임시 비밀번호는 이 창에서 한 번만 보인다
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("viewer");

  const load = useCallback(
    () => Promise.all([api("/auth/users"), api("/auth/groups")])
      .then(([u, m]) => { setRows(u); setMeta(m); setDraft(m.그룹.map(g => ({ ...g }))); })
      .catch(e => setErr(errText(e))), []);
  useEffect(() => { load(); }, [load]);

  const send = async (path, method, body) => {
    setErr("");
    try {
      const r = await api(path, {
        method, headers: { "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
      });
      await load();
      return r;
    } catch (e) { setErr(errText(e)); return null; }
  };
  const add = async () => {
    const r = await send("/auth/users", "POST", { 아이디: id, 이름: name, role });
    if (r) { setGiven({ 아이디: id.trim(), pw: r.임시비밀번호 }); setId(""); setName(""); }
  };
  const reset = async (u) => {
    if (!confirm(`${u.이름}(${u.아이디}) 계정의 비밀번호를 새로 발급할까요?
이 계정으로 로그인된 기기는 모두 로그아웃됩니다.`)) return;
    const r = await send(`/auth/users/${u.id}/password`, "POST");
    if (r) setGiven({ 아이디: u.아이디, pw: r.임시비밀번호 });
  };
  const flip = (list, key) => (list.includes(key) ? list.filter(k => k !== key) : [...list, key]);
  const 항목 = (meta && meta.항목) || [];
  const 그룹 = (meta && meta.그룹) || [];
  const saveGroups = () => send("/auth/groups", "PUT", {
    groups: [...draft.map(g => ({ key: g.key, label: g.label, perms: g.perms })),
             ...(fresh.label.trim() ? [{ label: fresh.label.trim(), perms: fresh.perms }] : [])],
  }).then(r => { if (r) setFresh({ label: "", perms: [] }); });
  const dropGroup = (g) => {
    if (confirm(`'${g.label}' 그룹을 지울까요?`)) send("/auth/groups", "PUT", { delete: [g.key] });
  };

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal users-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>계정 관리</h2>
        <div className="id-line">보기는 누구나 됩니다. 고치는 일은 아래 권한 항목이 체크된 계정만 됩니다.</div>

        {given && (
          <div className="users-given">
            <b>{given.아이디}</b> 임시 비밀번호 <code>{given.pw}</code>
            <p>이 창을 닫으면 다시 볼 수 없습니다. 본인에게 전하고, 로그인한 뒤
               왼쪽 아래 이름 › 비밀번호 변경으로 바꾸게 하세요.</p>
          </div>
        )}
        {err && <div className="pw-err">{err}</div>}

        <table className="users-tbl">
          <thead><tr><th>아이디</th><th>이름</th><th>권한 그룹</th><th>최근 로그인</th><th /></tr></thead>
          <tbody>
            {(rows || []).map(u => (
              <React.Fragment key={u.id}>
              <tr className={u.활성 ? "" : "off"}>
                <td>{u.아이디}</td>
                <td>{u.이름}</td>
                <td>
                  <select value={u.role}
                          onChange={e => send(`/auth/users/${u.id}`, "PUT", { role: e.target.value })}>
                    {그룹.map(g => <option key={g.key} value={g.key}>{g.label}</option>)}
                  </select>
                  {u.따로 && <span className="perm-own"> 따로 체크</span>}
                </td>
                <td>{!u.활성 ? "사용 중지" : !u.last_login ? "-"
                  : new Date(u.last_login.replace(" ", "T") + "Z").toLocaleString("sv-SE").slice(0, 16)}</td>
                <td className="users-act">
                  <button className="btn" onClick={() => setOpen(open === u.id ? null : u.id)}>
                    권한 {u.권한.length}/{항목.length}
                  </button>
                  <button className="btn" onClick={() => reset(u)}>비밀번호 새로 발급</button>
                  <button className="btn" onClick={() => send(`/auth/users/${u.id}`, "PUT", { 활성: !u.활성 })}>
                    {u.활성 ? "사용 중지" : "다시 사용"}
                  </button>
                </td>
              </tr>
              {open === u.id && (
                <tr className="perm-row">
                  <td colSpan={5}>
                    <div className="perm-checks">
                      {항목.map(it => (
                        <label key={it.key} title={it.설명}>
                          <input type="checkbox" checked={u.권한.includes(it.key)}
                                 onChange={() => send(`/auth/users/${u.id}`, "PUT", { perms: flip(u.권한, it.key) })} />
                          <span><b>{it.이름}</b><em>{it.설명}</em></span>
                        </label>
                      ))}
                    </div>
                    <p className="pw-note">여기서 체크를 바꾸면 이 계정에만 따로 적용됩니다.
                      그룹과 똑같이 맞추면 다시 그룹을 따라갑니다.</p>
                  </td>
                </tr>
              )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
        {!rows && !err && <div className="id-line">불러오는 중…</div>}

        <div className="users-new">
          <input placeholder="아이디" value={id} autoCapitalize="none" spellCheck={false}
                 onChange={e => setId(e.target.value)} />
          <input placeholder="이름" value={name} onChange={e => setName(e.target.value)} />
          <select value={role} onChange={e => setRole(e.target.value)}>
            {그룹.map(g => <option key={g.key} value={g.key}>{g.label}</option>)}
          </select>
          <button className="btn primary" disabled={!id.trim() || !name.trim()} onClick={add}>계정 만들기</button>
        </div>
        <p className="pw-note">
          계정은 지우지 않고 <b>사용 중지</b>로 막습니다(변경 이력에 이름이 남아 있어서).
          비밀번호는 임시 값을 발급하고 본인이 바꿉니다.
        </p>

        <h3 className="perm-h">권한 그룹</h3>
        <div className="id-line">그룹마다 고칠 수 있는 화면을 체크합니다. 그룹을 고치면 그 그룹을 쓰는 계정(따로 체크한 계정 제외)에 바로 적용됩니다.</div>
        <div className="perm-scroll">
          <table className="users-tbl perm-tbl">
            <thead><tr><th>그룹 이름</th>{항목.map(it => <th key={it.key} title={it.설명}>{it.이름}</th>)}<th>쓰는 계정</th><th /></tr></thead>
            <tbody>
              {draft.map((g, i) => (
                <tr key={g.key}>
                  <td><input value={g.label}
                             onChange={e => setDraft(d => d.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} /></td>
                  {항목.map(it => (
                    <td key={it.key} className="perm-c">
                      <input type="checkbox" checked={g.perms.includes(it.key)} title={`${g.label} · ${it.이름}`}
                             onChange={() => setDraft(d => d.map((x, j) => (j === i ? { ...x, perms: flip(x.perms, it.key) } : x)))} />
                    </td>
                  ))}
                  <td>{g.n}명</td>
                  <td className="users-act">{g.n === 0 && <button className="btn" onClick={() => dropGroup(g)}>지우기</button>}</td>
                </tr>
              ))}
              <tr>
                <td><input placeholder="새 그룹 이름" value={fresh.label}
                           onChange={e => setFresh(f => ({ ...f, label: e.target.value }))} /></td>
                {항목.map(it => (
                  <td key={it.key} className="perm-c">
                    <input type="checkbox" checked={fresh.perms.includes(it.key)} title={`새 그룹 · ${it.이름}`}
                           onChange={() => setFresh(f => ({ ...f, perms: flip(f.perms, it.key) }))} />
                  </td>
                ))}
                <td /><td />
              </tr>
            </tbody>
          </table>
        </div>
        <div className="users-new"><button className="btn primary" onClick={saveGroups}>권한 그룹 저장</button></div>
      </div>
    </div>
  );
}

function ExportModal({ onClose, showToast }) {
  const { loadError, failLoad, clearLoadError, attempt, retryLoad } = useLoadError();

  const topRef = useTopOnOpen(0);
  const [opts, setOpts] = useState(null);
  const [sel, setSel] = useState(null);   // {sheets:Set, eq:Set, jik:Set}

  useEffect(() => {
    clearLoadError();
    api("/export/options").then(o => {
      setOpts(o);
      let saved = null;
      try { saved = JSON.parse(localStorage.getItem("설비_export_cfg") || "null"); } catch (e) {}
      const allSheets = o.sheets.map(s => s.key);
      const pick = (arr, all) => new Set(arr ? arr.filter(x => all.includes(x)) : all);
      setSel({
        sheets: pick(saved?.sheets, allSheets),
        eq: pick(saved?.eq, o.eq_cols),
        jik: pick(saved?.jik, o.jik_cols),
      });
    }).catch(failLoad);
  }, [attempt]);

  useEffect(() => {
    const onKey = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (loadError || !opts || !sel) {
    return (
      <div className="modal-bg" onClick={onClose}>
        <div className="modal modal-sm" onClick={e => e.stopPropagation()}>
          {loadError ? <LoadError message={loadError} onRetry={retryLoad} onClose={onClose} /> : <div className="loading">불러오는 중…</div>}
        </div>
      </div>
    );
  }

  const toggle = (grp, key) => setSel(s => {
    const n = new Set(s[grp]); n.has(key) ? n.delete(key) : n.add(key);
    return { ...s, [grp]: n };
  });
  const setGroup = (grp, all) => setSel(s => ({ ...s, [grp]: new Set(all) }));

  const save = () => {
    const cfg = { sheets: [...sel.sheets], eq: [...sel.eq], jik: [...sel.jik] };
    try { localStorage.setItem("설비_export_cfg", JSON.stringify(cfg)); } catch (e) {}
    const p = new URLSearchParams();
    p.set("sheets", cfg.sheets.join(","));
    p.set("eq_cols", cfg.eq.join(","));
    p.set("jik_cols", cfg.jik.join(","));
    window.open("/export/excel?" + p.toString(), "_blank");
    onClose();
  };

  const anySheet = sel.sheets.size > 0;
  const hasEq = opts.sheets.some(s => s.kind === "eq" && sel.sheets.has(s.key));
  const hasJik = opts.sheets.some(s => s.kind === "jik" && sel.sheets.has(s.key));

  const chk = (grp, key, label) => (
    <label key={key} className="exp-chk">
      <input type="checkbox" checked={sel[grp].has(key)} onChange={() => toggle(grp, key)} />
      <span>{label}</span>
    </label>
  );
  const section = (title, grp, items, vals) => (
    <div className="exp-section">
      <div className="exp-head">
        <h3>{title}</h3>
        <span className="exp-allbtns">
          <button onClick={() => setGroup(grp, vals)}>전체</button>
          <button onClick={() => setGroup(grp, [])}>해제</button>
        </span>
      </div>
      <div className="exp-grid">{items}</div>
    </div>
  );

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal modal-export" ref={topRef} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>엑셀 내보내기</h2>
        <div className="id-line">포함할 시트와 컬럼을 고르세요. 선택은 다음에도 기억됩니다.</div>

        {section("시트", "sheets",
          opts.sheets.map(s => chk("sheets", s.key, s.label)),
          opts.sheets.map(s => s.key))}

        {hasEq && section("설비·인증 컬럼", "eq",
          opts.eq_cols.map(c => chk("eq", c, c)), opts.eq_cols)}

        {hasJik && section("직접생산 컬럼", "jik",
          opts.jik_cols.map(c => chk("jik", c, c)), opts.jik_cols)}

        <div className="modal-actions">
          <button className="btn" onClick={onClose}>취소</button>
          <button className="btn primary" disabled={!anySheet} onClick={save}>
            {anySheet ? "내보내기" : "시트를 선택하세요"}
          </button>
        </div>
      </div>
    </div>
  );
}
