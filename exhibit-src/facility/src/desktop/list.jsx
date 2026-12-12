/* 데스크톱 목록 — 설비 / 인증 / 지식재산 세 갈래가 같은 뼈대를 쓴다.
 *
 * 예전에는 셋이 한 표에 섞여 있었다. 그런데 칸이 채워진 비율을 재 보면 셋은
 * 완전히 다른 물건이다:
 *
 *              관리번호  사진  군   모델  만료일  상시유효
 *   설비 131     100%   60%  75%  60%   67%    24%
 *   인증  55       0     0    0  100%    4%    94%
 *   지식재산 29      0     0    0    0     0%     0%
 *
 * 특허에 '교정만료' 열이 있을 리 없고, KC 는 94%가 상시유효라 만료 관리 대상이
 * 아니며, 관리번호·사진·관리책임은 실물에만 있는 개념이다. 그래서 한 벌의 열을
 * 억지로 공유시키는 대신 **갈래마다 자기 열을 갖는다.**
 *
 * 화면 뼈대(필터 막대 · 표 · 오른쪽 미리보기 판)는 하나로 두고, 열과 필터만
 * 아래 `갈래정의` 가 갈아 끼운다.
 */
import React, { useEffect, useMemo, useState } from "react";
import { api, errText } from "../lib/api.js";
import { fmtDate, fmtRemain, gunLabel } from "../lib/format.js";
import { 법인목록, 법인하청목록, 사용상태목록 } from "../lib/consts.js";

const 상태목록 = ["만료", "임박(D-30)", "주의(D-90)", "유효", "상시유효", "미정"];
const 짧은상태 = {
  "만료": "만료", "임박(D-30)": "D-30", "주의(D-90)": "D-90",
  "유효": "유효", "상시유효": "상시", "미정": "미정",
};
const 상태키 = {
  "만료": "만료", "임박(D-30)": "임박", "주의(D-90)": "주의",
  "유효": "유효", "상시유효": "상시", "미정": "미정",
};
const 군목록 = ["전자정보통신군", "전기군", "금속군", "기타"];
const 설비종류 = ["검사설비", "생산설비", "설비사용계약"];
const 인증종류 = ["KC인증", "KS인증", "기타인증"];
const 재산종류 = ["특허(국내)", "디자인", "상표", "SW프로그램"];

/* 열 한 칸을 어떻게 그릴지. 갈래마다 이 중에서 골라 쓴다. */
const 열정의 = {
  상태: {
    label: "상태", sort: "잔여일", w: "88px",
    cell: (it) => (
      <span className={"dkl-st st-" + 상태키[it.상태]}>
        <i /><span className="mono">{fmtRemain(it.잔여일) || 짧은상태[it.상태]}</span>
      </span>
    ),
  },
  이름: {
    label: "설비 · 모델", sort: "대상명", w: "minmax(0, 1.7fr)",
    cell: (it) => (
      <span className="dkl-name">
        <i data-type={it.유형} />
        <span>
          <b>{it.대상명}</b>
          <em>{it.모델_규격 || it.식별번호 || " "}</em>
        </span>
      </span>
    ),
  },
  인증명: {
    label: "인증 · 모델", sort: "대상명", w: "minmax(0, 1.7fr)",
    cell: (it) => (
      <span className="dkl-name">
        <i data-type={it.유형} />
        <span>
          <b>{it.대상명}</b>
          <em>{it.모델_규격 || " "}</em>
        </span>
      </span>
    ),
  },
  재산명: {
    label: "명칭", sort: "대상명", w: "minmax(0, 2fr)",
    cell: (it) => (
      <span className="dkl-name">
        <i data-type={it.유형} />
        <span>
          <b>{it.대상명}</b>
          <em>{it.비고 || " "}</em>
        </span>
      </span>
    ),
  },
  관리번호: { label: "관리번호", w: "118px",
    cell: (it) => <span className="mono dim">{it.관리번호 || "—"}</span> },
  인증번호: { label: "인증번호", w: "minmax(0, 1fr)",
    cell: (it) => <span className="mono dim">{it.식별번호 || "—"}</span> },
  등록번호: { label: "등록·출원번호", w: "minmax(0, 1fr)",
    cell: (it) => <span className="mono dim">{it.식별번호 || "—"}</span> },
  법인: { label: "법인", sort: "법인", w: "52px",
    cell: (it) => <span className="dim">{it.법인}</span> },
  // 인증 전용 — '하청' 세 글자만 보여선 어느 업체 인증서인지 알 수 없어서 줄을 눌러
  // 비고를 봐야 했다. 이름은 서버가 라벨 서식에서 끌어와 준다(명의).
  명의: { label: "법인 · 명의", sort: "법인", w: "minmax(0, .9fr)",
    cell: (it) => (it.법인 !== "하청"
      ? <span className="dim">{it.법인}</span>
      : <span className="dim">{it.명의 || it.명의코드 || "하청"}
          {it.명의코드 && <span className="dp-hint"> {it.명의코드}</span>}</span>) },
  유형: { label: "유형", sort: "유형", w: "84px",
    cell: (it) => <span><span className="dkl-ty" data-type={it.유형}>{it.유형}</span></span> },
  종류: { label: "종류", w: "minmax(0, .9fr)",
    cell: (it) => <span className="dim">{it.소분류 || "—"}</span> },
  군: { label: "군", w: "minmax(0, .9fr)", wide: true,
    cell: (it) => <span className="dim">{gunLabel(it.대분류) || "—"}</span> },
  발급일: { label: "발급 · 등록일", w: "104px",
    cell: (it) => <span className="mono dim">{fmtDate(it.시작일)}</span> },
  만료일: { label: "만료일", sort: "만료일", w: "104px",
    cell: (it) => (
      <span className="mono dim">
        {it.상시유효 ? "상시" : fmtDate(it.만료일)}
      </span>
    ) },
  교정만료: { label: "교정만료", sort: "만료일", w: "104px",
    cell: (it) => <span className="mono dim">{it.상시유효 ? "상시" : fmtDate(it.만료일)}</span> },
  기관: { label: "발급 · 교정기관", w: "minmax(0, 1.1fr)", wide: true,
    cell: (it) => <span className="dim">{it.발급_교정기관 || "—"}</span> },
  사진: { label: "사진", w: "46px", wide: true,
    cell: (it) => <span className="mono faint r">{it.사진수 || 0}</span> },
  진행: { label: "진행", w: "80px",
    cell: (it) => (
      <span className={"dkl-ty" + (it.사용상태 === "출원중" ? " wip" : "")}>
        {it.사용상태 || "등록"}
      </span>
    ) },
};

/* 갈래 — 어떤 유형을 담고, 어떤 열·필터를 쓰는지 */
export const 갈래정의 = {
  equipments: {
    이름: "설비", 유형들: "교정", 기본정렬: "만료일",
    열: ["상태", "이름", "관리번호", "법인", "종류", "군", "교정만료", "기관", "사진"],
    필터: ["상태", "법인", "소분류:설비종류", "대분류:군", "사용상태"],
  },
  certs: {
    이름: "인증", 유형들: "KC인증,KS인증,기타인증", 기본정렬: "대상명",
    열: ["상태", "인증명", "인증번호", "명의", "유형", "기관", "발급일", "만료일"],
    // 하청 명의 37건이 여기 있다 — 이 갈래만 법인 필터에 '하청' 을 둔다
    필터: ["상태", "법인:법인하청목록", "유형:인증종류"],
    // KC 47건이 방송통신 적합등록이라 대부분 상시유효다. 만료로 거르는 화면이 아니다.
    안내: "대부분 상시유효입니다 — 갱신 대상은 ISO 3종과 만료일이 있는 것뿐입니다.",
  },
  ip: {
    이름: "지식재산", 유형들: "지식재산", 기본정렬: "대상명",
    열: ["종류", "재산명", "등록번호", "법인", "발급일", "만료일", "진행"],
    필터: ["법인", "소분류:재산종류", "사용상태"],
    안내: "만료일(존속기간)이 아직 비어 있습니다 — 줄을 눌러 상세에서 채울 수 있습니다.",
  },
};

const 필터목록 = {
  설비종류, 군목록, 인증종류, 재산종류, 법인목록, 법인하청목록, 사용상태목록,
};

export function DeskList({
  갈래 = "equipments", 데이터갈래,
  items, total, loading, error, filters, setFilters, sort, setSort, order, setOrder,
  stats, jikSummary, onOpen, onLabels, reload, showToast, isAdmin,
}) {
  const 정의 = 갈래정의[갈래] || 갈래정의.equipments;
  const [미리, set미리] = useState(null);
  const [sel, setSel] = useState(() => new Set());
  const [일괄만료, set일괄만료] = useState("");
  const [보인수, set보인수] = useState(120);

  useEffect(() => { set보인수(120); }, [items]);
  useEffect(() => { set미리(null); setSel(new Set()); }, [갈래]);
  // 목록이 새로 오면 판에 띄운 것도 갱신한다 — 저장 직후 옛 값이 남지 않게
  useEffect(() => {
    if (!미리) return;
    const 새것 = items.find(x => x.id === 미리.id);
    if (새것) set미리(새것);
  }, [items]);

  // 상태 알약의 숫자는 이 갈래 것만 — 전체를 세면 특허 29건이 '미정' 을 부풀린다
  const by = stats?.by_갈래상태?.[정의.이름] || {};
  const 걸린것 = Object.entries(filters).filter(([k, v]) => v && k !== "q");

  /* 서버가 걸러 주지만 여기서 한 번 더 거른다.
     `유형들` 을 모르는 옛 서버(재시작 안 한 상태)는 그 파라미터를 **조용히 무시**하고
     전부 돌려준다 — 그러면 지식재산 화면에 AVR·CAD 프로그램이 뜬다. 실제로 그렇게
     됐었다. 화면이 틀린 것을 보여 주느니 걸러 내고, 그런 일이 있었다고 말한다. */
  const 허용유형 = useMemo(() => new Set(정의.유형들.split(",")), [정의]);
  const 걸러진 = useMemo(() => items.filter(x => 허용유형.has(x.유형)), [items, 허용유형]);
  // 갈래를 막 바꾼 순간에는 아직 앞 갈래 목록이 담겨 있다. 그때 판단하면
  // 메뉴를 누를 때마다 경고가 번쩍인다 — 이 목록이 이 갈래 것일 때만 본다.
  const 제것 = 데이터갈래 === 갈래;
  const 기다리는중 = loading || !제것;
  const 서버안걸림 = 제것 && items.length > 걸러진.length;
  const 보인목록 = 제것 ? 걸러진.slice(0, 보인수) : [];
  const 실제건수 = 서버안걸림 ? 걸러진.length : total;
  const 상태칩쓰나 = 정의.필터.includes("상태");

  /* 좁은 창이나 미리보기 판이 열리면 부차적인 열(wide)을 뺀다.
     CSS 로 `display:none` 하면 그 칸이 격자에서 통째로 빠져 뒤 열들이 한 칸씩
     밀린다 — 트랙 수와 자식 수가 어긋나기 때문이다. 그래서 **열 목록 자체를**
     줄이고 격자도 같이 줄인다. */
  const [좁음, set좁음] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 1500px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1500px)");
    const on = (e) => set좁음(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const 줄임 = 좁음 || !!미리;
  const 열 = useMemo(
    () => 정의.열.map(k => [k, 열정의[k]]).filter(([, d]) => d && !(d.wide && 줄임)),
    [정의, 줄임]);

  const 격자 = {
    gridTemplateColumns: "36px " + 열.map(([, d]) => d.w).join(" "),
    minWidth: 36 + 열.reduce((a, [, d]) => a + (d.w.endsWith("px") ? parseInt(d.w) : 150), 0),
  };

  const 정렬 = (key) => {
    if (!key) return;
    if (sort === key) setOrder(order === "asc" ? "desc" : "asc");
    else { setSort(key); setOrder("asc"); }
  };

  const 모두체크 = 보인목록.length > 0 && 보인목록.every(x => sel.has(x.id));
  const 전체토글 = () => setSel(s => {
    const n = new Set(s);
    if (모두체크) 보인목록.forEach(x => n.delete(x.id));
    else 보인목록.forEach(x => n.add(x.id));
    return n;
  });
  const 하나토글 = (id) => setSel(s => {
    const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n;
  });

  const 일괄 = async (patch) => {
    const ids = [...sel];
    if (!ids.length) return;
    try {
      await Promise.all(ids.map(id => api(`/equipments/${id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      })));
      showToast(`${ids.length}건 일괄 수정`);
      setSel(new Set()); set일괄만료("");
      reload();
    } catch (e) { showToast("실패: " + e.message); }
  };

  const 셀렉트 = (키, 목록, 라벨) => (
    <div className="dkl-sel" key={키}>
      <select value={filters[키] || ""} className={filters[키] ? "on" : ""}
              onChange={e => setFilters(f => ({ ...f, [키]: e.target.value }))}>
        <option value="">{라벨}</option>
        {목록.map(v => <option key={v} value={v}>{v}</option>)}
      </select>
      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor"
           strokeWidth="2.4" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg>
    </div>
  );

  const 필터그리기 = (spec) => {
    if (spec === "상태") return null;      // 알약으로 따로 그린다
    const [키, 목록이름] = spec.split(":");
    const 라벨 = { 법인: "법인 전체", 유형: "유형 전체", 소분류: "종류 전체",
                   대분류: "군 전체", 사용상태: "상태 전체" }[키] || 키;
    const 목록 = 목록이름 ? 필터목록[목록이름] : 필터목록[키 + "목록"];
    return 셀렉트(키, 목록 || [], 라벨);
  };

  return (
    <div className={"dk-fill dkl" + (미리 ? " paneled" : "")}>
      <div className="dkl-main">
        <div className="dkl-filters">
          {상태칩쓰나 && (
            <>
              <div className="dkl-chips">
                {상태목록.map(s => (
                  <button key={s} data-st={상태키[s]}
                          className={"dkl-chip" + (filters.상태 === s ? " on" : "")}
                          onClick={() => setFilters(f => ({ ...f, 상태: f.상태 === s ? "" : s }))}>
                    {짧은상태[s]}<span className="mono">{by[s] || 0}</span>
                  </button>
                ))}
              </div>
              <span className="dkl-div" />
            </>
          )}
          {정의.필터.map(필터그리기)}
          {걸린것.length > 0 && (
            <button className="dkl-reset" onClick={() => setFilters(f => ({
              법인: "", 유형: "", 대분류: "", 제품군: "", 소분류: "",
              용도: "", 상태: "", 사용상태: "", 외주계약: "", q: f.q,
            }))}>초기화</button>
          )}
          <div className="dk-spacer" />
          <span className="dkl-count">
            {제것 ? <><b className="mono">{실제건수}</b>건</> : <span className="dim">…</span>}
          </span>
        </div>

        {서버안걸림 && (
          <div className="dkl-note bad">
            서버가 갈래 필터를 못 알아들었습니다 — <b>서버를 재시작해야 합니다.</b>
            (화면에서는 걸러서 보여 주고 있습니다: {items.length}건 중 {걸러진.length}건)
          </div>
        )}
        {정의.안내 && !걸린것.length && !서버안걸림 && (
          <div className="dkl-note">{정의.안내}</div>
        )}

        {sel.size > 0 && (
          <div className="dkl-bulk">
            <b className="mono">{sel.size}</b>개 선택
            <span className="dkl-bdiv" />
            {갈래 === "equipments" && (
              <select value="" onChange={e => e.target.value && 일괄({ 대분류: e.target.value })}>
                <option value="" disabled>군 변경…</option>
                {군목록.map(g => <option key={g}>{g}</option>)}
              </select>
            )}
            <select value="" onChange={e => {
              if (!e.target.value) return;
              일괄({ 사용상태: e.target.value === "정상" ? null : e.target.value });
            }}>
              <option value="" disabled>사용상태…</option>
              <option>정상</option>
              {사용상태목록.map(s => <option key={s}>{s}</option>)}
            </select>
            <label className="dkl-bdate">만료일
              <input type="date" value={일괄만료} onChange={e => set일괄만료(e.target.value)} />
            </label>
            <button className="dkl-bgo" disabled={!일괄만료}
                    onClick={() => 일괄({ 만료일: 일괄만료 })}>적용</button>
            <div className="dk-spacer" />
            {갈래 === "equipments" && (
              <button className="dkl-bghost" onClick={() => onLabels([...sel])}>선택 라벨 인쇄</button>
            )}
            <button className="dkl-bx" onClick={() => setSel(new Set())}>해제</button>
          </div>
        )}

        <div className="dkl-table">
          <div className="dkl-row head" style={격자}>
            <label className="dkl-ck">
              <input type="checkbox" checked={모두체크} onChange={전체토글} />
            </label>
            {열.map(([k, d]) => (
              <button key={k} className={"dkl-th" + (sort === d.sort ? " on" : "")}
                      onClick={() => 정렬(d.sort)}>
                {d.label}{sort === d.sort && <span className="ar">{order === "asc" ? "↑" : "↓"}</span>}
              </button>
            ))}
          </div>

          {기다리는중 && <div className="dkl-empty">불러오는 중…</div>}
          {!기다리는중 && error && <div className="dkl-empty">{error}</div>}
          {!기다리는중 && !error && 걸러진.length === 0 &&
            <div className="dkl-empty">조건에 맞는 항목이 없습니다.</div>}

          {보인목록.map(it => (
            <div key={it.id} style={격자}
                 className={"dkl-row" + (미리?.id === it.id ? " on" : "")
                   + (it.사용상태 && it.사용상태 !== "출원중" ? " off" : "")}
                 onClick={() => set미리(it)} onDoubleClick={() => onOpen(it.id)}>
              <label className="dkl-ck" onClick={e => e.stopPropagation()}>
                <input type="checkbox" checked={sel.has(it.id)} onChange={() => 하나토글(it.id)} />
              </label>
              {열.map(([k, d]) => (
                <React.Fragment key={k}>{d.cell(it)}</React.Fragment>
              ))}
            </div>
          ))}

          {보인수 < 걸러진.length && (
            <button className="dkl-more" onClick={() => set보인수(n => n + 200)}>
              더 보기 ({보인수}/{걸러진.length})
            </button>
          )}
        </div>
      </div>

      {미리 && (
        <Preview it={미리} 갈래={갈래} jikSum={jikSummary[미리.id]} onClose={() => set미리(null)}
                 onOpen={onOpen} onLabels={onLabels} isAdmin={isAdmin} />
      )}
    </div>
  );
}

/* 오른쪽 미리보기 판 — 확인용. 고치는 것은 전부 [상세 · 편집] 쪽이다 */
function Preview({ it, 갈래, jikSum, onClose, onOpen, onLabels, isAdmin }) {
  const [photos, setPhotos] = useState(null);
  const [photoErr, setPhotoErr] = useState("");
  const 실물 = 갈래 === "equipments";

  useEffect(() => {
    setPhotos(null);
    setPhotoErr("");
    if (!실물 || !it.사진수) { setPhotos([]); return; }
    let 지금것 = true;   // 행을 빨리 바꾸면 늦게 온 이전 응답이 다른 설비 사진으로 붙는다
    api(`/equipments/${it.id}`)
      .then(d => { if (지금것) setPhotos(d.photos || []); })
      .catch(e => { if (지금것) setPhotoErr(errText(e)); });
    return () => { 지금것 = false; };
  }, [it.id]);

  const 행들 = (실물 ? [
    ["모델 · 규격", it.모델_규격, false],
    ["식별번호", it.식별번호, true],
    ["군 · 분류", [gunLabel(it.대분류), it.소분류].filter(Boolean).join(" · "), false],
    ["용도", it.용도, false],
    ["발급 · 교정기관", it.발급_교정기관, false],
    ["교정일", fmtDate(it.시작일), true],
    ["증빙 · 성적서", it.증빙_성적서번호, true],
    ["구입년도", it.구입년도, true],
    ["관리책임", [it.관리책임_정, it.관리책임_부].filter(Boolean).join(" / "), false],
  ] : [
    ["종류", it.소분류, false],
    ["번호", it.식별번호, true],
    ["모델 · 규격", it.모델_규격, false],
    ["발급 · 등록기관", it.발급_교정기관, false],
    ["발급 · 등록일", fmtDate(it.시작일), true],
    ["만료 · 존속기간", it.상시유효 ? "상시유효" : fmtDate(it.만료일), true],
    ["증빙 번호", it.증빙_성적서번호 !== it.식별번호 ? it.증빙_성적서번호 : "", true],
    ["진행", it.사용상태, false],
  ]).concat([["비고", it.비고, false]]).filter(([, v]) => v);

  const st = 상태키[it.상태] || "미정";

  // Esc 로 옆판 닫기 — 단, 위에 모달이 떠 있으면 모달이 먼저 닫히게 둔다
  useEffect(() => {
    const k = (e) => {
      if (e.key !== "Escape" || document.querySelector(".modal-backdrop, .modal, [role=dialog]")) return;
      onClose();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);

  return (
    <aside className="dkl-panel">
      <div className="dkl-p-h">
        <span className="dkl-ty" data-type={it.유형}>{it.유형}</span>
        <span className="dkl-p-corp">{it.법인}</span>
        {it.사용상태 && <span className="dkl-p-use">{it.사용상태}</span>}
        <div className="dk-spacer" />
        <button className="dkl-p-x" onClick={onClose} title="닫기">×</button>
      </div>

      <div className="dkl-p-b">
        <div>
          <div className="dkl-p-name">{it.대상명}</div>
          <div className="dkl-p-no mono">
            {실물
              ? (it.관리번호 || "관리번호 없음") + (it.식별번호 ? " · " + it.식별번호 : "")
              : (it.식별번호 || "번호 없음")}
          </div>
        </div>

        {/* 만료일이 아예 없는 갈래(지식재산)에 D-day 상자를 띄우면 '미정' 만
            크게 찍혀 자리만 먹는다 — 값이 있을 때만 보여 준다 */}
        {/* 상시유효 는 0/1 숫자라 그대로 && 하면 '0' 이 화면에 찍힌다 — 불리언으로 */}
        {!!(it.만료일 || it.상시유효) && (
          <div className={"dkl-p-st st-" + st}>
            <div className="dkl-p-dday mono">{fmtRemain(it.잔여일) || (it.상시유효 ? "상시" : "—")}</div>
            <div className="dkl-p-stt">
              <b>{it.상태}</b>
              <span>{it.상시유효 ? "만료 없음" : "만료 " + fmtDate(it.만료일)}</span>
            </div>
          </div>
        )}
        {!it.만료일 && !it.상시유효 && (
          <div className="dkl-p-missing">
            만료일이 비어 있습니다 — <b>[상세 · 편집]</b> 에서 채우면 만료 관리에 들어옵니다.
          </div>
        )}

        {실물 && (
          <div className="dkl-p-photos">
            {photos === null && !photoErr && <div className="dkl-p-ph skel" />}
            {photoErr && <div className="dkl-p-ph" title={photoErr}>사진 불러오기 실패</div>}
            {photos?.slice(0, 2).map(p => (
              <img key={p.id} src={`/photos/${p.id}?w=240`} alt="" loading="lazy"
                   onClick={() => onOpen(it.id)} />
            ))}
            {photos && photos.length === 0 && <div className="dkl-p-ph">사진 없음</div>}
            <button className="dkl-p-add" onClick={() => onOpen(it.id)}>+ 사진</button>
          </div>
        )}

        <div className="dkl-p-rows">
          {행들.map(([k, v, mono]) => (
            <React.Fragment key={k}>
              <span>{k}</span><span className={mono ? "mono" : ""}>{v}</span>
            </React.Fragment>
          ))}
        </div>

        {it.유형 === "직생확인" && jikSum && (
          <div>
            <div className="dkl-p-sec">직접생산 품목 매칭 <span className="mono">{jikSum.matched_items?.length || 0}</span></div>
            <div className="dkl-p-chips">
              {(jikSum.matched_items || []).map(m => (
                <span key={m.id} className="dkl-p-chip">#{m.경쟁제품번호} {m.분류명}</span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="dkl-p-f">
        {실물 && <button className="dk-btn ghost sm" onClick={() => onLabels([it.id])}>라벨</button>}
        <button className="dk-btn ink sm grow" onClick={() => onOpen(it.id)}>
          {isAdmin ? "상세 · 편집" : "상세 보기"}
        </button>
      </div>
    </aside>
  );
}
