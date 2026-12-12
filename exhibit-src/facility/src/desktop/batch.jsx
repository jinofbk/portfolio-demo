/* 갱신 묶음 — 재교정 차트의 세 번째 탭.
 *
 * 갱신일이 한 달 안쪽으로 모인 직생은 재교정·서류를 한 번에 준비하는 게 실무다.
 * 왼쪽에서 직생을 고르면(가까운 것끼리 미리 묶어 둠) 오른쪽에 그 묶음의 준비물이
 * 법인별로 나온다 — 기준일까지 교정이 끊기는 설비(군별 대수), 아직 없는 필요설비,
 * 서류(품목 고유 → 품목 공통 → 법인 공통 순).
 *
 * 계산은 서버 `/renewal_batch` 가 한다. 직생 현황·갱신 가이드와 같은 매칭 함수를
 * 쓰므로 숫자가 화면마다 어긋나지 않는다.
 */
import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { api, errText } from "../lib/api.js";
import { fmtRemain, gunLabel } from "../lib/format.js";
import { 법인목록 } from "../lib/consts.js";

const 묶음간격 = 30;   // 묶음 첫 갱신일에서 이 일수 안이면 같은 묶음
const 일수 = (a, b) => (new Date(b) - new Date(a)) / 86400000;
const 서류색 = { 완료: "st-유효", 준비중: "st-임박", 해당없음: "st-상시", 없음: "st-만료" };

export function DeskBatch({ jikList, onSelectEquipment, showToast }) {
  const [법인, set법인] = useState(() => localStorage.getItem("설비_jik법인") || "일산");

  // 갱신일순으로 늘어놓고, 첫 건에서 30일 안쪽까지를 한 묶음으로
  const 묶음들 = useMemo(() => {
    const rows = jikList.filter(j => j.법인 === 법인 && j.만료일)
      .sort((a, b) => a.만료일.localeCompare(b.만료일));
    const out = [];
    rows.forEach(j => {
      const 끝 = out[out.length - 1];
      if (끝 && 일수(끝[0].만료일, j.만료일) <= 묶음간격) 끝.push(j);
      else out.push([j]);
    });
    return out;
  }, [jikList, 법인]);

  const [고름, set고름] = useState(() => new Set());
  // 법인을 바꾸면 가장 이른 묶음을 기본으로 고른다 — 빈 오른쪽을 남기지 않게
  useEffect(() => { set고름(new Set((묶음들[0] || []).map(j => j.id))); }, [묶음들]);

  const 토글 = (ids, on) => set고름(s => {
    const n = new Set(s);
    ids.forEach(id => (on ? n.add(id) : n.delete(id)));
    return n;
  });

  const [d, setD] = useState(null);
  const [err, setErr] = useState(null);
  useEffect(() => {
    if (!고름.size) { setD(null); return; }
    setErr(null);
    api(`/renewal_batch?ids=${[...고름].join(",")}`)
      .then(setD).catch(e => setErr(errText(e)));
  }, [고름]);

  // 화면과 다른 종이 양식(Report)을 body 바로 아래 두고 인쇄할 때만 그것만 낸다 — 신규 진단과 같은 방식
  const 인쇄 = () => {
    document.body.classList.add("printing-batch");
    window.addEventListener("afterprint",
      () => document.body.classList.remove("printing-batch"), { once: true });
    window.print();
  };

  return (
    <div className="dkb">
      <div className="dkb-list">
        <div className="dkj-list-h">
          <div className="dkj-seg">
            {법인목록.map(c => (
              <button key={c} className={법인 === c ? "on" : ""} onClick={() => set법인(c)}>{c}</button>
            ))}
          </div>
          <div className="dk-spacer" />
          <span className="dkj-count">{고름.size}건 고름</span>
        </div>
        {묶음들.length === 0 && <div className="dkj-empty">{법인} 직접생산확인이 없습니다</div>}
        {묶음들.map((g, i) => {
          const 다 = g.every(j => 고름.has(j.id));
          const 첫 = g[0].만료일.slice(0, 10), 끝 = g[g.length - 1].만료일.slice(0, 10);
          return (
            <div key={i} className="dkb-grp">
              <label className="dkb-grp-h">
                <input type="checkbox" checked={다} onChange={e => 토글(g.map(j => j.id), e.target.checked)} />
                <b className="mono">{첫 === 끝 ? 첫 : `${첫} ~ ${끝.slice(5)}`}</b>
                <span>{g.length}건 · {fmtRemain(g[0].잔여일)}</span>
              </label>
              {g.map(j => (
                <label key={j.id} className="dkb-item">
                  <input type="checkbox" checked={고름.has(j.id)}
                         onChange={e => 토글([j.id], e.target.checked)} />
                  <span className="dkb-item-n">{j.대상명}</span>
                  {j.제품군 && <em>{gunLabel(j.제품군)}</em>}
                  <span className="mono dkb-item-d">{j.만료일.slice(5, 10)}</span>
                </label>
              ))}
            </div>
          );
        })}
      </div>

      <div className="dkb-body">
        {!고름.size && <div className="dkj-empty">왼쪽에서 직접생산 품목을 고르세요</div>}
        {err && <div className="dkj-empty">{err}</div>}
        {고름.size > 0 && !d && !err && <div className="dkj-empty">계산 중…</div>}
        {d && (
          <div className="dkb-actions">
            <button className="dk-btn ink sm" onClick={인쇄}>보고서 인쇄 · PDF</button>
          </div>
        )}
        {d && createPortal(<Report d={d} />, document.body)}
        {d && d.법인별.map(g => (
          <Corp key={g.법인} g={g} 기준일={d.기준일} onSelectEquipment={onSelectEquipment} />
        ))}
      </div>
    </div>
  );
}

/* 같은 종류 보유 전부 — 군이 달라도(급할 때 땜빵용). 실사 보유목록은 군을 따지므로 군 다른 건 표시만 */
function Cands({ e, onSelectEquipment }) {
  return (
    <div className="dkb-cands">
      <span className="dkb-muted">같은 종류 {e.후보.length}대</span>
      {e.후보.map(x => (
        <button key={x.id} className={"dkb-cand" + (x.id === e.id ? " me" : "")}
                onClick={() => onSelectEquipment(x.id)}
                title={`${x.대상명} · ${x.대분류 || "군 미지정"}`}>
          <span className="mono">{x.관리번호 || x.대상명}</span>
          {x.대분류 !== e.대분류 && <em>{gunLabel(x.대분류) || "군 미지정"}</em>}
          <span className={"mono " + (x.우선순위 === "상시유효" ? "st-유효"
            : (x.잔여일 ?? -1) < 0 ? "st-만료" : x.잔여일 <= 90 ? "st-임박" : "st-유효")}>
            {x.우선순위 === "상시유효" ? "상시" : (x.만료일 || "미확인").slice(0, 10)}
          </span>
        </button>
      ))}
    </div>
  );
}

function Corp({ g, 기준일, onSelectEquipment }) {
  const 꼭 = g.교정.filter(e => !e.대체있음);
  const 대체 = g.교정.filter(e => e.대체있음);
  const n = g.직생.length;
  return (
    <section className="dkb-corp">
      <div className="dkb-corp-h">
        <b>{g.법인}</b> · 직접생산 {n}건 · 기준일 <b className="mono">{기준일}</b>
        <span className="dkb-hint">고른 것 중 가장 늦은 갱신일 — 그날까지 교정이 살아 있어야 함</span>
      </div>

      <h4><span>재교정 <b className="mono">{꼭.length}</b>대</span>
        {Object.entries(g.군별).map(([k, v]) => (
          <span key={k} className="dkb-chip">{gunLabel(k)} <b className="mono">{v}</b></span>
        ))}
      </h4>
      {g.교정.length === 0
        ? <div className="dkb-none">기준일까지 교정이 끊기는 설비 없음</div>
        : (
          <div className="dkj-table">
            <div className="dkj-row dkb-row head">
              <span>설비</span><span>관리번호</span><span>군</span><span>교정만료</span><span>필요설비 · 직접생산</span>
            </div>
            {[...꼭, ...대체].map(e => (
              <React.Fragment key={e.id}>
              <button className={"dkj-row dkb-row" + (e.대체있음 ? " alt" : "")}
                      onClick={() => onSelectEquipment(e.id)}
                      title={e.대체있음 ? (e.같은종류
                        ? "같은 종류 다른 한 대를 교정하면 됨 — 보유목록에 올릴 거면 이것도 교정"
                        : "같은 필요설비를 기준일 넘어서까지 유효한 다른 설비가 채움 — 보유목록에 올릴 거면 이것도 교정") : e.직생.join(", ")}>
                <span className="dkj-need">{e.대상명}{e.대체있음 && <em className="dkb-alt">{e.같은종류 ? "다른 한 대로 충분" : "대체 있음"}</em>}</span>
                <span className="mono">{e.관리번호 || e.식별번호 || "—"}</span>
                <span>{gunLabel(e.대분류) || "—"}</span>
                <span className={"mono " + ((e.잔여일 ?? 0) < 0 ? "st-만료" : "st-임박")}>{e.만료일 || "미확인"}</span>
                <span className="dkb-muted">{e.필요설비.join(", ")} · {e.직생.length}건</span>
              </button>
              {!e.대체있음 && e.후보?.length > 0 && <Cands e={e} onSelectEquipment={onSelectEquipment} />}
              </React.Fragment>
            ))}
          </div>
        )}

      {g.미보유.length > 0 && (
        <>
          <h4><span>미보유 필요설비 <b className="mono">{g.미보유.length}</b>종</span></h4>
          <ul className="dkb-ul">
            {g.미보유.map(m => (
              <li key={m.필요설비}><b>{m.필요설비}</b> <span className="dkb-muted">— {m.직생.join(", ")}</span></li>
            ))}
          </ul>
        </>
      )}

      <h4>서류</h4>
      <ul className="dkb-ul">
        {g.품목서류.map(p => {
          const 완 = p.항목.filter(x => x.상태 === "완료" || x.상태 === "해당없음").length;
          return (
            <li key={p.서류명} className={!p.전체 && p.항목.length <= 3 ? "dkb-own" : ""}>
              <b>{p.서류명}</b>{" "}
              <span className="dkb-muted">
                {p.전체 ? `전 품목 ${n}건` : p.항목.length <= 3 ? p.항목.map(x => x.직생).join(", ") : `${p.항목.length}/${n}건`}
                {" · "}준비 {완}/{p.항목.length}
              </span>
            </li>
          );
        })}
      </ul>
      <details className="dkb-common">
        <summary>법인 공통 서류 {g.공통서류.length}종 · 준비 {g.공통서류.filter(x => x.상태 === "완료" || x.상태 === "해당없음").length}</summary>
        <ul className="dkb-ul">
          {g.공통서류.map(x => (
            <li key={x.id}><b>{x.서류명}</b> <span className={"dkb-st " + (서류색[x.상태] || "")}>{x.상태}</span>
              {x.비고 && <span className="dkb-muted"> — {x.비고}</span>}</li>
          ))}
        </ul>
      </details>
    </section>
  );
}

/* ── 보고서(인쇄 전용) ─ 화면에서는 안 보인다. print.css 의 body.printing-batch ── */
const 준비됨 = x => x.상태 === "완료" || x.상태 === "해당없음";
const 날 = s => (s || "").slice(0, 10) || "미확인";
// 고시의 필요설비 이름 중 설비 이름과 다른 것만 (같으면 두 번 적지 않는다)
const 다른이름 = e => e.필요설비.filter(n => n.replace(/\s/g, "") !== (e.대상명 || "").replace(/\s/g, "")).join(", ");

const 만료별 = 직생 => {
  const m = new Map();
  직생.forEach(j => { const k = 날(j.갱신일); if (!m.has(k)) m.set(k, []); m.get(k).push(j); });
  return [...m.entries()];
};

export function Report({ d }) {
  const 오늘 = new Date().toLocaleDateString("sv-SE");
  return (
    <div className="dkb-report">
      <h1>직접생산확인 갱신 준비 — 검사설비 교정 현황</h1>
      <div className="rp-meta">
        출력일 {오늘} · 기준일 {d.기준일} (고른 품목 중 가장 늦은 갱신일, 이날까지 교정이 유효해야 함)
      </div>
      {d.법인별.map(g => {
        const 꼭 = g.교정.filter(e => !e.대체있음);
        const 대체 = g.교정.filter(e => e.대체있음);
        const 남은공통 = g.공통서류.filter(x => !준비됨(x));
        return (
          <section key={g.법인}>
            <h2>{g.법인} <small>직접생산확인 {g.직생.length}건</small></h2>
            {/* 품목은 이름이 짧고 만료일이 몇 개로 겹친다 — 표 한 줄씩이면 오른쪽이 비므로
                만료일로 묶고 이름은 여러 단으로 흘린다 */}
            {만료별(g.직생).map(([날짜, js]) => (
              <div key={날짜} className="rp-jgrp">
                <div className="rp-jgrp-h"><b>{날짜}</b> 만료 · {fmtRemain(js[0].잔여일)} · {js.length}건</div>
                <ul className="rp-jlist">
                  {js.map(j => (
                    <li key={j.id}>{j.대상명}{j.제품군 && j.제품군 !== "기타" && <small>{gunLabel(j.제품군)}</small>}</li>
                  ))}
                </ul>
              </div>
            ))}

            <h3>교정해야 하는 설비 {꼭.length}대</h3>
            {꼭.length === 0 ? <div className="rp-sub">기준일까지 교정이 끊기는 설비 없음</div> : (
              <table className="rp-t sm">
                <thead><tr><th style={{ width: "13%" }}>설비</th><th style={{ width: "11%" }}>관리번호</th><th style={{ width: "8%" }}>군</th>
                  <th style={{ width: "9%" }}>교정 만료</th><th style={{ width: "27%" }}>해당 품목</th><th>같은 종류 보유 (군 무관)</th></tr></thead>
                <tbody>
                  {꼭.map(e => (
                    <tr key={e.id}>
                      <td>{e.대상명}{다른이름(e) && <div className="rp-sub">고시 이름: {다른이름(e)}</div>}</td>
                      <td>{e.관리번호 || e.식별번호 || "—"}</td>
                      <td>{gunLabel(e.대분류) || "—"}</td>
                      <td>{날(e.만료일)}</td>
                      <td>{e.직생.join(", ")}</td>
                      <td>{(e.후보 || []).filter(x => x.id !== e.id).map(x =>
                        `${x.관리번호 || x.대상명}(${gunLabel(x.대분류) || "군 미지정"}, ${x.우선순위 === "상시유효" ? "상시" : 날(x.만료일)})`
                      ).join(", ") || "없음"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {대체.length > 0 && (<>
              <h3>다른 설비로 대신할 수 있어 교정하지 않아도 되는 설비 {대체.length}대</h3>
              <table className="rp-t sm">
                <thead><tr><th style={{ width: "13%" }}>설비</th><th style={{ width: "11%" }}>관리번호</th><th style={{ width: "8%" }}>군</th>
                  <th style={{ width: "9%" }}>교정 만료</th><th>해당 품목</th></tr></thead>
                <tbody>
                  {대체.map(e => (
                    <tr key={e.id}><td>{e.대상명}</td><td>{e.관리번호 || e.식별번호 || "—"}</td>
                      <td>{gunLabel(e.대분류) || "—"}</td><td>{날(e.만료일)}</td><td>{e.직생.join(", ")}</td></tr>
                  ))}
                </tbody>
              </table>
            </>)}

            {g.미보유.length > 0 && (<>
              <h3>보유 대장에서 찾지 못한 필요설비 {g.미보유.length}종</h3>
              <table className="rp-t sm">
                <thead><tr><th style={{ width: "40%" }}>필요설비</th><th>해당 품목</th></tr></thead>
                <tbody>{g.미보유.map(m => <tr key={m.필요설비}><td>{m.필요설비}</td><td>{m.직생.join(", ")}</td></tr>)}</tbody>
              </table>
            </>)}

            <h3>서류 준비</h3>
            <table className="rp-t sm">
              <thead><tr><th style={{ width: "40%" }}>서류</th><th>해당 품목</th><th style={{ width: "12%" }}>준비</th></tr></thead>
              <tbody>
                {g.품목서류.map(p => (
                  <tr key={p.서류명}><td>{p.서류명}</td>
                    <td>{p.전체 ? `전 품목 ${g.직생.length}건` : p.항목.map(x => x.직생).join(", ")}</td>
                    <td>{p.항목.filter(준비됨).length}/{p.항목.length}</td></tr>
                ))}
                <tr><td>법인 공통 서류 {g.공통서류.length}종</td>
                  <td>{남은공통.length ? `준비 안 된 것: ${남은공통.map(x => x.상태 && x.상태 !== "없음" ? `${x.서류명}(${x.상태})` : x.서류명).join(", ")}` : "전부 준비됨"}</td>
                  <td>{g.공통서류.length - 남은공통.length}/{g.공통서류.length}</td></tr>
              </tbody>
            </table>
          </section>
        );
      })}
    </div>
  );
}
