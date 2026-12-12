/* 데스크톱 재교정 차트 — 시안 "Equipment Desktop" 의 RECAL CHART.
 *
 * 시안의 이 화면은 **달력**이다. 앞으로 12개월 중 어느 달에 무엇의 교정이
 * 끝나는지를 한 판에 늘어놓는다. "이번 분기에 몇 대를 보내야 하나"를 눈으로
 * 세는 화면이라, 교정 업체에 몇 대씩 묶어 보낼지 계획할 때 쓴다.
 *
 * 예전 화면은 다른 질문에 답하고 있었다 — "이 설비 한 대를 재교정하면 직생
 * 몇 건이 살아나나"(우선순위). 그것도 갱신철에 실제로 쓰는 화면이라 버리지
 * 않고 탭으로 남겼다. 두 화면은 서로 다른 것을 묻는다.
 *
 * 이미 만료된 것은 12개월 칸 어디에도 못 넣는다. 왼쪽에 '지남' 칸을 하나 더
 * 두었다 — 시안에는 없지만, 18대를 화면에서 지워 버릴 수는 없다.
 */
import React, { useEffect, useMemo, useState } from "react";
import { api } from "../lib/api.js";
import { fmtRemain, gunLabel } from "../lib/format.js";
import { RecalibrationChart } from "../pages/equipment.jsx";
import { DeskBatch } from "./batch.jsx";

const 법인들 = [["", "전체"], ["파주", "파주"], ["일산", "일산"]];

/* 남은 날짜로 급한 정도를 나눈다 — 색이 곧 언제까지인지를 말한다 */
function 급함(잔여) {
  if (잔여 == null) return "unk";
  if (잔여 < 0) return "over";
  if (잔여 <= 30) return "d30";
  if (잔여 <= 90) return "d90";
  return "ok";
}

export function DeskRecal({ jikList, onSelectEquipment, statusKey, showToast }) {
  const [탭, set탭] = useState("달력");
  const [법인, set법인] = useState("");
  const [items, setItems] = useState(null);
  const [지남펼침, set지남펼침] = useState(false);

  useEffect(() => {
    // 교정 유형(검사·생산설비)만. 직생확인·KC/KS 의 만료는 갱신 가이드가 맡는다.
    api("/equipments?유형=교정&limit=1000&sort=만료일&order=asc")
      .then(d => setItems(d.items || []))
      .catch(e => { setItems([]); showToast("불러오기 실패: " + e.message); });
  }, []);

  // 이번 달부터 12개 — 달력의 뼈대
  const 달들 = useMemo(() => {
    const 이번 = new Date();
    return Array.from({ length: 12 }, (_, i) => {
      const d = new Date(이번.getFullYear(), 이번.getMonth() + i, 1);
      return { key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`,
               라벨: `${String(d.getFullYear()).slice(2)}.${String(d.getMonth() + 1).padStart(2, "0")}`,
               이번달: i === 0 };
    });
  }, []);

  const 행들 = useMemo(() => {
    if (!items) return [];
    const 마지막 = 달들[달들.length - 1].key;
    return items
      .filter(x => x.만료일 && (!법인 || x.법인 === 법인))
      // 12개월 뒤보다 먼 것은 이 달력에 자리가 없다 — 지금 계획할 대상도 아니다
      .filter(x => (x.잔여일 != null && x.잔여일 < 0) || (x.만료일 || "").slice(0, 7) <= 마지막)
      .sort((a, b) => (a.만료일 || "").localeCompare(b.만료일 || ""));
  }, [items, 법인, 달들]);

  const 달별 = useMemo(() => {
    const m = Object.fromEntries(달들.map(d => [d.key, 0]));
    let 지남 = 0;
    행들.forEach(x => {
      if (x.잔여일 != null && x.잔여일 < 0) { 지남 += 1; return; }
      const k = (x.만료일 || "").slice(0, 7);
      if (k in m) m[k] += 1;
    });
    return { m, 지남 };
  }, [행들, 달들]);

  // 이미 지난 것은 12개월 칸 어디에도 안 들어가서 줄만 차지한다. 스무 대쯤
  // 되면 그 줄들이 화면을 다 먹어 정작 달력이 비어 보인다 — 접어 둔다.
  const [지난것, 앞으로] = useMemo(() => [
    행들.filter(x => x.잔여일 != null && x.잔여일 < 0),
    행들.filter(x => !(x.잔여일 != null && x.잔여일 < 0)),
  ], [행들]);
  const 보일행 = 지남펼침 ? [...지난것, ...앞으로] : 앞으로;

  const 격자 = {
    gridTemplateColumns: `260px 76px repeat(12, minmax(58px, 1fr))`,
    minWidth: 260 + 76 + 12 * 58,
  };

  return (
    <div className="dk-scroll dkr2">
      <div className="dkr2-head">
        <div className="dkj-seg">
          {[["달력", "12개월 일정"], ["우선", "재교정 우선순위"], ["묶음", "갱신 묶음"]].map(([v, l]) => (
            <button key={v} className={탭 === v ? "on" : ""} onClick={() => set탭(v)}>{l}</button>
          ))}
        </div>
        {탭 === "달력" && (
          <>
            <div className="dkj-seg">
              {법인들.map(([v, l]) => (
                <button key={l} className={법인 === v ? "on" : ""}
                        onClick={() => set법인(v)}>{l}</button>
              ))}
            </div>
            <div className="dk-spacer" />
            <span className="dkr2-sum">
              <b className="mono">{행들.length}</b>대
              {달별.지남 > 0 && <> · 이미 지남 <b className="mono st-만료">{달별.지남}</b></>}
            </span>
          </>
        )}
      </div>

      {탭 === "묶음" ? (
        <DeskBatch jikList={jikList} onSelectEquipment={onSelectEquipment} showToast={showToast} />
      ) : 탭 === "우선" ? (
        <RecalibrationChart onSelectEquipment={onSelectEquipment}
                            statusKey={statusKey} showToast={showToast} />
      ) : (
        <>
          <div className="dkr2-legend">
            칸 = 그 달에 교정이 끝나는 설비 (칸 숫자는 날짜, 월 아래 작은 숫자는 그 달 대수) ·
            <span className="st-만료"><i className="dkr2-dot" /> 만료</span>
            <span className="st-임박"><i className="dkr2-dot" /> D-30</span>
            <span className="st-주의"><i className="dkr2-dot" /> D-90</span>
            <span className="st-유효"><i className="dkr2-dot" /> 여유</span>
          </div>

          {items === null && <div className="dkj-empty">불러오는 중…</div>}
          {items && 보일행.length === 0 && 지난것.length === 0 && (
            <div className="dkc-empty">앞으로 12개월 안에 교정이 끝나는 설비가 없습니다.</div>
          )}

          {행들.length > 0 && (
            <div className="dkr2-table">
              <div className="dkr2-row head" style={격자}>
                <span className="dkr2-eq">설비 · 앞으로 12개월</span>
                <span className="dkr2-m past">지남</span>
                {달들.map(d => (
                  <span key={d.key} className={"dkr2-m" + (d.이번달 ? " now" : "")}>
                    <b className="mono">{d.라벨}</b>
                    {달별.m[d.key] > 0 && <em className="mono">{달별.m[d.key]}</em>}
                  </span>
                ))}
              </div>

              {지난것.length > 0 && (
                <button className="dkr2-past" onClick={() => set지남펼침(v => !v)}>
                  <b className="st-만료">이미 지남 {지난것.length}대</b>
                  <span>
                    교정이 이미 끝난 설비입니다 — 이 달력에는 자리가 없습니다.
                    {지남펼침 ? " 접기" : " 눌러서 펼치기"}
                  </span>
                </button>
              )}

              {보일행.map(x => {
                const 지남 = x.잔여일 != null && x.잔여일 < 0;
                const 달 = (x.만료일 || "").slice(0, 7);
                const 일 = Number((x.만료일 || "").slice(8, 10)) || "";
                const cls = 급함(x.잔여일);
                return (
                  <button key={x.id} className="dkr2-row" style={격자}
                          onClick={() => onSelectEquipment(x.id)}>
                    <span className="dkr2-eq">
                      <i data-type={x.유형} />
                      <span>
                        <b>{x.대상명}</b>
                        <em className="mono">{x.관리번호 || x.식별번호 || "—"}</em>
                        {x.대분류 && <em className="gun">{gunLabel(x.대분류)}</em>}
                      </span>
                    </span>
                    <span className="dkr2-c past">
                      {지남 && <i className={"dkr2-p " + cls}>{fmtRemain(x.잔여일)}</i>}
                    </span>
                    {달들.map(d => (
                      <span key={d.key} className={"dkr2-c" + (d.이번달 ? " now" : "")}>
                        {!지남 && d.key === 달 && <i className={"dkr2-p " + cls}>{일}</i>}
                      </span>
                    ))}
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
