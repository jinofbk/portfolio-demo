/* 모바일 설비 상세 — 시안 "Equipment Mobile" 의 DETAIL 화면.
 *
 * PC 의 EquipmentModal 을 좁은 화면에 욱여넣지 않고 따로 만든다. 현장에서 폰으로
 * 하는 일은 정해져 있다 — 무엇인지 보고, 언제까지인지 보고, 사진 찍어 붙이고,
 * 교정 갱신 날짜를 적는 것. 그 넷에 맞춘 화면이다.
 *
 * 삭제·제출서류·전체 항목 수정처럼 자리가 필요한 일은 PC 에 둔다.
 *
 * 사진 촬영
 * ---------
 * `<input type="file" capture="environment">` 는 폰의 카메라 앱을 띄운다.
 * getUserMedia 와 달리 HTTPS 가 필요 없어서, http 로 서비스하는 이 앱에서도
 * 실제로 찍어 올릴 수 있다. (QR 스캔은 영상 스트림이 필요해 이 방법이 안 통한다)
 */
import React, { useEffect, useRef, useState } from "react";
import { api, errText } from "../lib/api.js";
import { STATUS_COLORS, fmtDate, fmtRemain, gunLabel } from "../lib/format.js";

const sk = (s) => "st-" + (STATUS_COLORS[s] || "미정");

const Icon = {
  back: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M19 12H5M12 19l-7-7 7-7" /></svg>
  ),
  camera: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" /></svg>
  ),
};

/* 직생 품목 매칭 — 우리가 보유한 것을 먼저, 신호등으로.
 *
 * 설비 이름으로 매칭되는 경쟁제품은 수십 개가 나올 수 있는데, 그중 실제로
 * 우리가 직생확인을 **받아 둔** 품목은 몇 개뿐이다. 나머지는 '받으려면 이 설비가
 * 쓰인다'는 참고 정보다. 둘을 같은 무게로 늘어놓으면 지금 챙겨야 할 것이 묻힌다.
 *
 * 그래서 보유한 것만 먼저 보여주고 만료 상태를 색으로 단다. 나머지는 접어 둔다.
 */
function MatchSection({ 매칭, 더보기, set더보기, onJik }) {
  const 보유 = 매칭.filter(m => (m.보유직생설비 || []).length);
  const 나머지 = 매칭.filter(m => !(m.보유직생설비 || []).length);
  const 볼것 = 더보기 ? 나머지 : [];

  return (
    <div className="mob-dt-sec">
      <div className="mob-dt-sec-t">
        보유 직접생산 품목 <span className="mono">{보유.length}</span>
      </div>
      <div className="mob-dt-matches">
        {보유.length === 0 && <div className="dim">이 설비로 받아 둔 직접생산 품목이 없습니다</div>}
        {보유.map((m, i) => {
          // 한 품목에 직생확인이 여럿 걸릴 수 있다 — 가장 급한 것으로 색을 정한다
          const 급 = [...m.보유직생설비].sort(
            (a, b) => (a.잔여일 ?? 9e9) - (b.잔여일 ?? 9e9))[0];
          return (
            <button key={i} className={"mob-match own " + sk(급.상태)} onClick={() => onJik(m)}>
              <span className="mob-match-dot" />
              <span className="mono no">#{m.경쟁제품번호}</span>
              <span className="nm">{m.분류명}</span>
              <span className="mono dd">{fmtRemain(급.잔여일)}</span>
            </button>
          );
        })}
      </div>

      {나머지.length > 0 && (
        <>
          <button className="mob-more" onClick={() => set더보기(v => !v)}>
            {더보기 ? "접기 ▴" : `이 설비가 쓰이는 다른 품목 ${나머지.length}개 더보기 ▾`}
          </button>
          {더보기 && (
            <div className="mob-dt-matches">
              {볼것.map((m, i) => (
                <button key={i} className="mob-match" onClick={() => onJik(m)}>
                  <span className="mono no">#{m.경쟁제품번호}</span>
                  <span className="nm">{m.분류명}</span>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export function MobileDetail({ id, isAdmin, showToast, onBack, onJik, reload }) {
  const [d, setD] = useState(null);
  const [err, setErr] = useState(null);
  const [editing, setEditing] = useState(false);
  const [f, setF] = useState({ 시작일: "", 만료일: "", 발급_교정기관: "" });
  const [busy, setBusy] = useState(false);
  const [올리는중, set올리는중] = useState(0);
  const [매칭더보기, set매칭더보기] = useState(false);
  const fileRef = useRef(null);

  const 불러오기 = () => api(`/equipments/${id}`).then(setD).catch(e => setErr(errText(e)));
  useEffect(() => { setD(null); setErr(null); setEditing(false); 불러오기(); }, [id]);

  if (err) return (
    <div className="mob-screen">
      <div className="mob-dt-bar">
        <button className="mob-icon" onClick={onBack}><Icon.back width="22" height="22" /></button>
      </div>
      {/찾을 수 없|404/.test(err)
        ? <div className="mob-empty">
            <b>이 번호의 설비가 없습니다</b>
            <div style={{ marginTop: 6 }}>폐기했거나 지운 설비의 라벨일 수 있습니다. 홈에서 이름·관리번호로 찾아 보세요.</div>
            <button className="mob-btn-primary" style={{ marginTop: 16 }} onClick={onBack}>홈으로</button>
          </div>
        : <div className="mob-empty">{err}</div>}
    </div>
  );
  if (!d) return (
    <div className="mob-screen">
      <div className="mob-dt-bar">
        <button className="mob-icon" onClick={onBack}><Icon.back width="22" height="22" /></button>
      </div>
      <div className="mob-empty">불러오는 중…</div>
    </div>
  );

  const e = d.equipment;
  const photos = d.photos || [];
  const certs = d.certs || [];
  const 매칭 = d.직생매칭 || [];
  const 고친것 = Object.entries(f).filter(([, v]) => v);
  // 교정 대상이 아니면(KC·KS 인증, 직접생산확인 등) '교정' 말 대신 발급·갱신
  const 교정 = e.유형 === "교정";
  const 시작말 = 교정 ? "교정일" : "발급일";
  const 갱신말 = 교정 ? "교정 갱신" : "만료일 갱신";

  const 저장 = async () => {
    if (!editing) { setEditing(true); return; }
    if (!고친것.length) return;
    setBusy(true);
    try {
      await api(`/equipments/${id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(고친것)),
      });
      setEditing(false);
      setF({ 시작일: "", 만료일: "", 발급_교정기관: "" });
      await 불러오기();
      reload?.();
      showToast("저장됨");
    } catch (x) { showToast(errText(x)); } finally { setBusy(false); }
  };

  const 사진올리기 = async (files) => {
    const list = [...files];
    if (!list.length) return;
    set올리는중(list.length);
    let 성공 = 0;
    for (const file of list) {
      const fd = new FormData();
      fd.append("file", file);
      try { await api(`/equipments/${id}/photos`, { method: "POST", body: fd }); 성공++; }
      catch (x) { showToast(errText(x)); break; }
    }
    set올리는중(0);
    if (성공) { await 불러오기(); reload?.(); showToast(`사진 ${성공}장 올렸습니다`); }
  };

  const 성적서올리기 = async (file) => {
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    set올리는중(1);
    try { await api(`/equipments/${id}/files`, { method: "POST", body: fd }); await 불러오기(); showToast("성적서를 올렸습니다"); }
    catch (x) { showToast(errText(x)); } finally { set올리는중(0); }
  };

  const 행 = [
    ["관리번호", e.관리번호, true], ["식별번호", e.식별번호, true],
    ["모델 / 규격", e.모델_규격, false], ["법인", e.법인, false],
    ["군", gunLabel(e.대분류), false], ["소분류", e.소분류, false],
    [시작말, fmtDate(e.시작일), true], ["만료일", fmtDate(e.만료일), true],
    ["발급·교정기관", e.발급_교정기관, false],
    ["사용상태", e.사용상태 || "정상", false],
  ].filter(([, v]) => v);

  return (
    <div className="mob-screen">
      <div className="mob-dt-bar">
        <button className="mob-icon" onClick={onBack}><Icon.back width="22" height="22" /></button>
        <div className={"mob-dt-no" + (e.관리번호 ? " mono" : "")}>{e.관리번호 || e.대상명 || ""}</div>
        {/* 갱신 시작은 아래 막대 한 곳에서 — 머리줄엔 입력 중일 때 '취소' 만 */}
        {isAdmin && editing && (
          <button className="mob-pill on"
                  onClick={() => { setEditing(false); setF({ 시작일: "", 만료일: "", 발급_교정기관: "" }); }}>
            취소
          </button>
        )}
      </div>

      <div className="mob-body mob-dt-body">
        {/* 사진 — 대표 크게, 옆에 한 장 + 추가 버튼 */}
        <div className="mob-dt-photos">
          <div className="mob-dt-p1">
            {photos[0]
              ? <img src={`/photos/${photos[0].id}?w=480`} alt="" />
              : <span>사진 없음</span>}
            {photos[0] && <span className="mob-dt-tag">대표</span>}
          </div>
          <div className="mob-dt-p2">
            {photos[1]
              ? <img src={`/photos/${photos[1].id}?w=240`} alt="" />
              : <span>{photos.length > 1 ? `+${photos.length - 1}` : ""}</span>}
          </div>
          <button className="mob-dt-add" disabled={!!올리는중} onClick={() => fileRef.current?.click()}>
            <Icon.camera width="20" height="20" />
            {올리는중 ? `올리는 중 ${올리는중}` : "추가"}
          </button>
          {/* capture 가 붙으면 폰에서 카메라 앱이 바로 열린다 */}
          <input ref={fileRef} type="file" accept="image/*" capture="environment" multiple
                 hidden onChange={ev => { 사진올리기(ev.target.files); ev.target.value = ""; }} />
        </div>

        <div className="mob-dt-kind">
          <span className="mob-dt-dot" data-type={e.유형} />
          <span className="mob-dt-ty" data-type={e.유형}>{e.유형}</span>
          <span className="dim">· {e.법인}{e.대분류 ? " · " + gunLabel(e.대분류) : ""}</span>
        </div>
        <h1 className="mob-dt-name">{e.대상명}</h1>
        {e.모델_규격 && <div className="mob-dt-model">{e.모델_규격}</div>}

        {/* 상태 + 남은 날 */}
        <div className="mob-dt-status">
          <div>
            <span className={"mob-st " + sk(e.상태)}>{e.상태}</span>
            <div className="mob-dt-dates">
              {교정 ? "교정" : "발급"} {fmtDate(e.시작일)} → 만료 {fmtDate(e.만료일)}
            </div>
          </div>
          <div className={"mob-dt-dday " + sk(e.상태)}>{fmtRemain(e.잔여일)}</div>
        </div>

        {/* 성적서 — 현장에서 '이 계측기 성적서 있어?' 에 바로 열어 보이려고. 최신이 위 */}
        <div className="mob-dt-sec">
          <div className="mob-dt-sec-t">
            성적서 {e.증빙_성적서번호 && <span className="mono">{e.증빙_성적서번호}</span>}
          </div>
          <div className="mob-dt-matches">
            {certs.length === 0 && <div className="dim">올린 성적서 파일이 없습니다</div>}
            {certs.map(c => (
              <a key={c.id} className="mob-match own" href={`/equipment_files/${c.id}`} target="_blank" rel="noreferrer">
                <span className="nm">{c.original_name}</span>
                <span className="mono dd">{fmtDate(c.uploaded_at)}</span>
              </a>
            ))}
          </div>
          {isAdmin && (
            <label className="mob-more" style={{ display: "block", textAlign: "center" }}>
              {올리는중 ? "올리는 중…" : "+ 성적서 파일 올리기 (PDF·사진)"}
              <input type="file" accept="application/pdf,image/*" hidden disabled={!!올리는중}
                     onChange={ev => { 성적서올리기(ev.target.files[0]); ev.target.value = ""; }} />
            </label>
          )}
        </div>

        {editing && (
          <div className="mob-dt-edit">
            <div className="mob-dt-edit-t">{갱신말} 입력</div>
            <div className="mob-dt-edit-2">
              <label>{시작말}
                <input type="date" value={f.시작일}
                       onChange={ev => setF(s => ({ ...s, 시작일: ev.target.value }))} /></label>
              <label>만료일
                <input type="date" value={f.만료일}
                       onChange={ev => setF(s => ({ ...s, 만료일: ev.target.value }))} /></label>
            </div>
            <input placeholder="발급·교정기관" value={f.발급_교정기관}
                   onChange={ev => setF(s => ({ ...s, 발급_교정기관: ev.target.value }))} />
          </div>
        )}

        <div className="mob-dt-rows">
          {행.map(([k, v, mono]) => (
            <div className="mob-dt-row" key={k}>
              <span>{k}</span><span className={mono ? "mono" : ""}>{v}</span>
            </div>
          ))}
        </div>

        <MatchSection 매칭={매칭} 더보기={매칭더보기} set더보기={set매칭더보기} onJik={onJik} />
      </div>

      <div className="mob-dt-foot">
        <button className="mob-foot-b" disabled={!!올리는중} onClick={() => fileRef.current?.click()}>
          <Icon.camera width="18" height="18" />사진 추가
        </button>
        {isAdmin && (
          <button className="mob-foot-p" disabled={busy || (editing && !고친것.length)} onClick={저장}>
            {editing ? (고친것.length ? (busy ? "저장 중…" : "저장") : "변경 없음") : 갱신말}
          </button>
        )}
      </div>
    </div>
  );
}
