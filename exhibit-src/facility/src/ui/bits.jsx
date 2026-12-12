import React, { useState, useEffect, useRef } from "react";
import { api, errText } from "../lib/api.js";
import { 대분류목록, 법인목록, 법인하청목록, 비활성상태, 사용상태목록, 유형목록, 제품군목록, 하청유형 } from "../lib/consts.js";
import { STATUS_COLORS, fmtDate, fmtRemain, gunLabel, 표시 } from "../lib/format.js";

export function ChipRow({ items, max, render }) {
  const [open, setOpen] = useState(false);
  const shown = open ? items : items.slice(0, max);
  const extra = items.length - max;
  return (
    <div className="chip-row">
      {shown.map(render)}
      {extra > 0 && (
        <button className="chip-more" onClick={(e) => { e.stopPropagation(); setOpen(o => !o); }}>
          {open ? "접기" : `+${extra}`}
        </button>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// 필요 서류 (증빙) 카드 — 직생 품목의 증빙 dict 렌더
// ──────────────────────────────────────────────────────────

export function EvidenceCards({ evi }) {
  if (!evi || Object.keys(evi).length === 0) {
    return <div className="evi-empty">필요 서류 정보 없음</div>;
  }
  const order = ["생산공장", "생산시설", "생산인력", "생산공정", "생산공정_전체", "생산공정_필수", "기타"];
  const keys = Object.keys(evi).sort((a, b) => {
    const ia = order.indexOf(a); const ib = order.indexOf(b);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
  return (
    <div className="evidence">
      {keys.map(k => evi[k] && (
        <div className="evi-card" key={k}>
          <h4>{k.replace("_", " ")}</h4>
          <div className="body">{evi[k]}</div>
        </div>
      ))}
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// 직생확인 행 — 필요 교정장비 추적 섹션 (EquipmentModal 안에 삽입)
// ──────────────────────────────────────────────────────────

export function ItemPicker({ jikName, onClose, onPick }) {
  const [q, setQ] = useState("");
  const [src, setSrc] = useState("");   // "" = 전체(합침) — 직접생산 품목 화면과 같은 기본값
  const [list, setList] = useState([]);
  const [err, setErr] = useState("");
  useEffect(() => {
    const p = new URLSearchParams();
    if (src) p.set("출처", src); else p.set("합침", "1");
    if (q) p.set("q", q);
    api(`/jiksaeng/items?${p}`).then(d => { setList(d.items); setErr(""); })
      .catch(e => { setList([]); setErr(errText(e)); });
  }, [q, src]);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal-sm" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <h3>"{jikName}" 에 연결할 직접생산 품목</h3>
          <button className="modal-x" onClick={onClose}>✕</button>
        </div>
        <div className="src-tabs" style={{ marginBottom: 8 }}>
          {[["", "전체"], ["중기부", "별표(중기부)"], ["법령API", "법령API"]].map(([v, label]) => (
            <button key={v} className={src === v ? "active" : ""} onClick={() => setSrc(v)}>
              {label}
            </button>
          ))}
        </div>
        <input className="picker-search" autoFocus value={q}
               onChange={e => setQ(e.target.value)} placeholder="분류명·세부제품 검색" />
        <div className="picker-list">
          {list.length === 0 ? (
            <div className="empty" style={{ padding: 24 }}>{err ? `불러오기 실패: ${err}` : "검색 결과 없음"}</div>
          ) : list.map(it => (
            <div key={it.id} className="picker-row" onClick={() => onPick(it)}>
              <b>#{it.경쟁제품번호} {it.분류명}</b>
              <span className="small">
                {(it.세부제품 || []).join(", ")} · 필요설비 {it.필요설비수}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// 폼 (공통)
// ──────────────────────────────────────────────────────────

export function FormGrid({ values, onChange }) {
  // autoFocus 를 쓰면 브라우저가 그 칸을 보이려고 모달을 아래로 굴린다.
  // 커서는 그대로 두고 스크롤만 막는다.
  const 대상명Ref = useRef(null);
  useEffect(() => { 대상명Ref.current?.focus({ preventScroll: true }); }, []);
  const sel = (key, options) => {
    const cur = values[key] || "";
    // 현재값이 목록에 없으면(예: 기타/금속군) 그 값도 옵션에 포함해 보존
    const opts = cur && !options.includes(cur) ? [...options, cur] : options;
    return (
      <select value={cur} onChange={e => onChange(key, e.target.value)}>
        <option value="">—</option>
        {opts.map(o => <option key={o} value={o}>{표시(o)}</option>)}
      </select>
    );
  };
  const text = (key, opts = {}) => (
    <input value={values[key] || ""} onChange={e => onChange(key, e.target.value)} {...opts} />
  );
  const date = (key, disabled) => (
    <input type="date" disabled={disabled} value={(values[key] || "").slice(0, 10)}
           onChange={e => onChange(key, e.target.value || null)} />
  );
  const 상시잠금 = !!values.상시유효;
  const isJik = values.유형 === "직생확인";   // 직생확인: 대분류=경쟁제품명, 소분류=세부품명
  return (
    <div className="form-grid">
      {/* 하청 명의는 인증에만 준다 — 교정·직생 화면에 뜨면 안 되는 값이다 */}
      <label>법인</label>
      {sel("법인", 하청유형.includes(values.유형) ? 법인하청목록 : 법인목록)}
      <label>유형</label>{sel("유형", 유형목록)}

      {values.법인 === "하청" && (<>
        <label>명의코드</label>
        {/* 업체 이름은 여기 저장하지 않는다 — 라벨 서식이 이미 명의코드별로 들고 있어서,
            코드를 넣으면 서버가 그 이름을 붙여 준다. 두 이름으로 갈리지 않게. */}
        <span className="form-oem">
          <input value={values.명의코드 || ""} maxLength={6} placeholder="예: HMN"
                 title="라벨·시리얼의 명의코드와 같은 값"
                 style={{ textTransform: "uppercase" }}
                 onChange={e => onChange("명의코드", e.target.value.toUpperCase())} />
          <span className={values.명의 ? "dim" : "dp-hint"}>
            {values.명의 || (values.명의코드 ? "라벨 서식에 없는 코드입니다" : "라벨의 명의코드를 넣으면 업체 이름이 붙습니다")}
          </span>
        </span>
      </>)}

      {isJik && (<>
        <label>제품군</label>
        <select value={values.제품군 || ""} onChange={e => onChange("제품군", e.target.value)}
                title="신청서·제출서류 폴더 규격에 쓰임 (전기_바닥형보행신호등 등)">
          <option value="">— 미지정</option>
          {제품군목록.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
      </>)}

      <label>{isJik ? "경쟁제품명" : "대분류"}</label>
      {isJik ? text("대분류") : sel("대분류", 대분류목록)}
      <label>{isJik ? "세부품명" : "소분류"}</label>{text("소분류")}

      <label>대상명 *</label>
      {/* 모달을 열면 바로 입력할 수 있게 — 필수이면서 거의 항상 먼저 치는 칸 */}
      <input className="wide-input" ref={대상명Ref} value={values.대상명 || ""}
             onChange={e => onChange("대상명", e.target.value)} />

      {values.유형 === "교정" && (<>
        <label>관리번호</label>
        <input value={values.관리번호 || ""} placeholder={`비우면 자동 (${values.법인 === "일산" ? "ULMI" : "ULMP"}-검-001 꼴)`}
               onChange={e => onChange("관리번호", e.target.value)} />
        {values.구관리번호 && <>
          <label>구 관리번호</label>
          <input value={values.구관리번호} readOnly title="2026-08 리뉴얼 전 번호 — 자산관리물표 대조용"
                 style={{ background: "var(--surface-2)", color: "var(--muted)" }} />
        </>}
        <label>관리 부서</label>
        <input value={values.관리책임_정 || ""} placeholder="부서 (예: 경영지원팀)"
               onChange={e => onChange("관리책임_정", e.target.value)} />
        <label>관리 담당자</label>
        <input value={values.관리책임_부 || ""} placeholder="담당자 (예: 박하늘 과장)"
               onChange={e => onChange("관리책임_부", e.target.value)} />
      </>)}
      <label>식별번호</label>{text("식별번호")}
      <label>모델/규격</label>{text("모델_규격")}
      {values.유형 === "교정" && (<>
        <label>구입년도</label>
        <input value={values.구입년도 || ""} placeholder="제출서류용 (예: 2015, 2023.10)"
               onChange={e => onChange("구입년도", e.target.value)} />
      </>)}

      {/* 용도는 자유기술 메모다 (2026-08-28 확정). 골라 넣는 값이 아니므로
          사이드 필터에서 뺐고, 일괄수정의 값 지정 버튼도 없앴다 */}
      <label>용도</label>
      <textarea className="wide-input" value={values.용도 || ""} rows={2}
                placeholder="이 설비를 무엇에 쓰는지 자유롭게 (예: 외경 치수 정밀측정 용)"
                onChange={e => onChange("용도", e.target.value)} />

      <label>발급·교정기관</label>{text("발급_교정기관")}
      <label>증빙·성적서번호</label>{text("증빙_성적서번호")}

      {/* 날짜 두 칸의 뜻이 유형마다 다르다. '시작일/만료일' 이라고만 써 두면
          특허를 넣으면서 무엇을 적어야 하는지 알 수 없다. */}
      <label className={상시잠금 ? "dim" : ""}>{날짜이름(values.유형)[0]}</label>
      {date("시작일", 상시잠금)}
      <label className={상시잠금 ? "dim" : ""}>{날짜이름(values.유형)[1]}</label>
      {date("만료일", 상시잠금)}

      {values.유형 === "지식재산" && (
        <>
          <label />
          <div className="form-hint">
            존속기간은 등록원부의 값을 그대로 적는다. 참고로 법정 기본은
            <b> 특허·디자인 = 출원일로부터 20년</b>,
            <b> 상표 = 등록일로부터 10년(갱신 가능)</b> 이고,
            <b> SW 프로그램 등록은 만료가 없다</b> — 그건 <b>상시유효</b> 로 두면 된다.
          </div>
        </>
      )}

      <label>상시유효</label>
      <input type="checkbox" checked={상시잠금}
             onChange={e => {
               const on = e.target.checked;
               onChange("상시유효", on);
               if (on) { onChange("시작일", null); onChange("만료일", null); }
             }} />

      {/* 앞 칸 수에 따라 오른쪽 열로 밀리지 않게 줄 첫 칸에 고정 */}
      <label style={{ gridColumn: 1 }}>비고</label>
      <textarea className="wide-input" value={values.비고 || ""}
                onChange={e => onChange("비고", e.target.value)} rows={2} />

      <label>비고2</label>
      <textarea className="wide-input" value={values.비고2 || ""}
                onChange={e => onChange("비고2", e.target.value)} rows={2} />

      <label>사용상태</label>{sel("사용상태", 사용상태목록)}
    </div>
  );
}

/* 유형별 날짜 칸 이름 — [시작일 자리, 만료일 자리] */
function 날짜이름(유형) {
  if (유형 === "교정") return ["교정일", "교정 만료일"];
  if (유형 === "지식재산") return ["등록일", "존속기간 만료"];
  if (유형 === "직생확인") return ["발급일", "유효기간 만료"];
  return ["발급일", "만료일"];        // KC·KS·기타인증
}


export function EquipmentPicker({ need, onClose, onPick, corp, gun }) {
  const [q, setQ] = useState(need.표준명 || need.필요설비 || "");
  const [list, setList] = useState([]);
  const [err, setErr] = useState("");
  const strictGun = (gun === "전기군" || gun === "전자정보통신군") ? gun : null;
  useEffect(() => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (corp) p.set("법인", corp);       // 법인 분리 — 그 직생 법인 설비만
    if (strictGun) { p.set("대분류", strictGun); p.set("생산설비공용", "1"); }   // 군 분리 — 검사설비만, 생산설비는 군 무관 공용
    p.set("limit", "60");
    api(`/equipments?${p}`).then(d => { setList(d.items); setErr(""); })
      .catch(e => { setList([]); setErr(errText(e)); });
  }, [q, corp, strictGun]);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal-sm" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <h3>"{need.필요설비}" 에 연결할 설비 선택{corp ? ` (${corp}${strictGun ? "·" + strictGun : ""} 설비만)` : ""}</h3>
          <button className="modal-x" onClick={onClose}>✕</button>
        </div>
        <input className="picker-search" autoFocus value={q}
               onChange={e => setQ(e.target.value)}
               placeholder="설비 대상명·식별번호 검색" />
        <div className="picker-list">
          {list.length === 0 ? (
            <div className="empty" style={{ padding: 24 }}>{err ? `불러오기 실패: ${err}` : "검색 결과 없음"}</div>
          ) : list.map(e => {
            const inactive = 비활성상태.includes(e.사용상태);
            const stKey = STATUS_COLORS[e.상태] || "미정";
            return (
            <div key={e.id} className={"picker-row" + (inactive ? " inactive" : "")} onClick={() => onPick(e)}>
              <b>
                {e.대상명}
                {e.대분류 && <span className={"gun-tag " + gunLabel(e.대분류)}>{gunLabel(e.대분류)}</span>}
                {inactive && <span className="pick-inactive">✕ {e.사용상태}</span>}
              </b>
              <span className="small">
                {e.관리번호 ? `${e.관리번호} · ` : ""}{e.법인} · {표시(e.유형)}
                {e.식별번호 ? ` · ${e.식별번호}` : ""}{e.모델_규격 ? ` · ${e.모델_규격}` : ""}
              </span>
              <span className="pick-status">
                <span className={"card-status " + stKey} data-status={e.상태}>{e.상태}</span>
                {e.잔여일 != null && <span className={"pick-dday " + (e.잔여일 < 0 ? "over" : e.잔여일 <= 90 ? "soon" : "")}>{fmtRemain(e.잔여일)}</span>}
                <span className="pick-expiry">만료 {fmtDate(e.만료일)}</span>
              </span>
            </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
