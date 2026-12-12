/* 모바일 신규 등록 — 시안 "Equipment Mobile" 의 CREATE 화면.
 *
 * 폰에서 하는 등록은 '방금 들어온 물건을 일단 올려 두는 것'이다. 그래서 꼭
 * 필요한 것만 받는다 — 대상명 하나만 필수, 나머지는 나중에 PC 에서 채워도 된다.
 * 선택지가 정해진 항목(법인·유형·군)은 타이핑 대신 눌러서 고른다. 폰에서
 * 드롭다운은 열고 고르고 닫는 세 동작이 필요하지만 칩은 한 번이면 된다.
 *
 * 관리번호는 서버가 붙인다 — 사람이 정하면 겹친다.
 */
import React, { useEffect, useRef, useState } from "react";
import { api, errText } from "../lib/api.js";
import { 대분류목록, 법인목록, 유형목록 } from "../lib/consts.js";
import { 표시 } from "../lib/format.js";

const Back = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
       strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M19 12H5M12 19l-7-7 7-7" /></svg>
);

export function MobileCreate({ onBack, onCreated, showToast, 미리채움 }) {
  // 직생 품목 화면에서 '+ 일산' 으로 들어오면 대상명·법인·유형이 채워져 있다
  const [f, setF] = useState({
    대상명: "", 법인: "파주", 유형: "교정", 대분류: "전자정보통신군",
    모델_규격: "", 식별번호: "", 시작일: "", 만료일: "", 발급_교정기관: "",
    ...(미리채움 || {}),
  });
  const [이름오류, set이름오류] = useState(false);
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setF(s => ({ ...s, [k]: v }));
  // 고친 게 있으면 뒤로가기(← · 폰 제스처) 때 버릴지 묻는다 — 판단은 MobileShell 의 popstate 가 이 깃발로
  const 처음 = useRef(f);
  useEffect(() => {
    window.__mobDirty = JSON.stringify(f) !== JSON.stringify(처음.current);
  }, [f]);
  useEffect(() => () => { window.__mobDirty = false; }, []);

  const 등록 = async () => {
    if (!f.대상명.trim()) { set이름오류(true); return; }
    if (!f.법인) { showToast("법인을 고르세요"); return; }   // 직접생산 품목에서 법인을 안 고르고 넘어온 경우 — 파주으로 잘못 들어가던 것
    setBusy(true);
    try {
      // 빈 칸은 아예 안 보낸다 — 서버가 빈 문자열을 값으로 저장하지 않도록
      const body = Object.fromEntries(
        Object.entries({ ...f, 대상명: f.대상명.trim() }).filter(([, v]) => v !== ""));
      const r = await api("/equipments", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      showToast(`등록됨${r.관리번호 ? ` · ${r.관리번호}` : ""}`);
      window.__mobDirty = false;
      onCreated(r.id);
    } catch (e) { showToast(errText(e)); } finally { setBusy(false); }
  };

  const 칩들 = (키, 목록) => (
    <div className="mob-cr-chips">
      {목록.map(v => (
        <button key={v} className={"mob-cr-chip" + (f[키] === v ? " on" : "")}
                data-type={키 === "유형" ? v : undefined}
                onClick={() => set(키, v)}>{표시(v)}</button>
      ))}
    </div>
  );

  return (
    <div className="mob-screen">
      <div className="mob-cr-bar">
        <button className="mob-icon" onClick={onBack}><Back width="22" height="22" /></button>
        <div className="mob-bar-t">신규 등록</div>
        <div className="mono dim mob-cr-no">관리번호 자동</div>
      </div>

      <div className="mob-body mob-cr-body">
        <div className="mob-cr-f">
          <label>대상명 <span className="req">*</span></label>
          <input value={f.대상명} placeholder="예: 디지털멀티미터"
                 className={이름오류 ? "bad" : ""}
                 onChange={e => { set("대상명", e.target.value); set이름오류(false); }} />
          {이름오류 && <div className="mob-cr-err">대상명을 입력하세요</div>}
        </div>

        <div className="mob-cr-f">
          <label>법인</label>
          <div className="mob-cr-two">
            {법인목록.map(v => (
              <button key={v} className={f.법인 === v ? "on" : ""}
                      onClick={() => set("법인", v)}>{v}</button>
            ))}
          </div>
        </div>

        <div className="mob-cr-f"><label>유형</label>{칩들("유형", 유형목록)}</div>
        {f.유형 !== "직생확인" && <div className="mob-cr-f"><label>군 (검사·생산설비)</label>{칩들("대분류", 대분류목록)}</div>}

        <div className="mob-cr-2">
          <label className="mob-cr-f">모델 / 규격
            <input value={f.모델_규격} placeholder="FLUKE 87V"
                   onChange={e => set("모델_규격", e.target.value)} /></label>
          <label className="mob-cr-f">식별번호 (S/N)
            <input value={f.식별번호} placeholder="S/N" className="mono"
                   onChange={e => set("식별번호", e.target.value)} /></label>
          <label className="mob-cr-f">교정일
            <input type="date" value={f.시작일}
                   onChange={e => set("시작일", e.target.value)} /></label>
          <label className="mob-cr-f">만료일
            <input type="date" value={f.만료일}
                   onChange={e => set("만료일", e.target.value)} /></label>
        </div>

        <label className="mob-cr-f">발급 · 교정기관
          <input value={f.발급_교정기관} placeholder="예: 한국산업기술시험원"
                 onChange={e => set("발급_교정기관", e.target.value)} /></label>

        <div className="mob-cr-note">
          사진은 등록한 뒤 상세 화면에서 찍어 붙일 수 있습니다
        </div>
      </div>

      <div className="mob-dt-foot">
        <button className="mob-cr-go" disabled={busy} onClick={등록}>
          {busy ? "등록 중…" : "등록"}
        </button>
      </div>
    </div>
  );
}
