/* 모바일 KC 시리얼 — 시안 "Equipment Mobile" 의 SERIAL 화면.
 *
 * 현장에서 폰으로 하는 일은 '몇 장 더 뽑아야 한다'를 처리하는 것이다.
 * 서식을 고르고, 수량을 정하고, 발급하고, 최근 뭉치를 확인하는 데까지만 둔다.
 * 부착·출고 기록처럼 표가 필요한 일은 PC 에 있다.
 *
 * 시리얼은 한 번 나가면 되돌릴 수 없다(번호를 다시 쓰지 않는 것이 원칙).
 * 그래서 발급 버튼에는 무엇이 몇 개 나가는지 문장으로 적어 두고, 조회 계정은
 * 아예 누르지 못하게 한다.
 */
import React, { useEffect, useState } from "react";
import { api, errText } from "../lib/api.js";
import { thisMonth } from "../lib/format.js";

const Back = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
       strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M19 12H5M12 19l-7-7 7-7" /></svg>
);

const 칩색 = { 발급: "", 부착: "st-유효", 출고: "st-교정", 폐기: "st-미정" };

export function MobileSerial({ isAdmin, onBack, showToast }) {
  const [stats, setStats] = useState(null);
  const [labels, setLabels] = useState([]);
  const [고른라벨, set고른라벨] = useState(null);
  const [수량, set수량] = useState(10);
  const [제조년월, set제조년월] = useState(thisMonth());
  const [busy, setBusy] = useState(false);

  const 불러오기 = async () => {
    try {
      const [s, l] = await Promise.all([
        api("/serials/stats"),
        api("/serials/labels?limit=500"),
      ]);
      setStats(s);
      const 쓸것 = (l.items || l).filter(x => !x.발급중지 && x.제품군);
      setLabels(쓸것);
      set고른라벨(v => v ?? (쓸것[0]?.id ?? null));
    } catch (e) { showToast(errText(e)); }
  };
  useEffect(() => { 불러오기(); }, []);

  const lab = labels.find(l => l.id === 고른라벨);

  const 발급 = async () => {
    if (!isAdmin || !lab) return;
    // PC 발급 화면과 같이 한 번 묻는다 — 번호는 되돌릴 수 없다 (전엔 폰만 묻지 않고 바로 나갔다)
    if (!confirm(`${lab.명의} / ${lab.모델명} · ${수량}개를 발급합니다.
발급된 번호는 되돌리거나 다시 쓸 수 없습니다. 진행할까요?`)) return;
    setBusy(true);
    try {
      const r = await api("/serials/blocks", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 라벨_id: lab.id, 수량: 수량 }),
      });
      showToast(`${수량}개 발급됨${r.시작번호 != null ? ` (${r.시작번호}~${r.끝번호})` : ""}`);
      await 불러오기();
    } catch (e) { showToast(errText(e)); } finally { setBusy(false); }
  };

  const 상태별 = stats?.상태별 || {};

  return (
    <div className="mob-screen">
      <div className="mob-list-head">
        <div className="mob-bar">
          <button className="mob-icon" onClick={onBack}><Back width="22" height="22" /></button>
          <div className="mob-bar-t">KC 시리얼</div>
          <div className="mob-sr-hint mono">명의-제품군-YY-00000</div>
        </div>
        <div className="mob-sr-stats">
          {["발급", "인계", "부착", "출고", "폐기"].map(k => (
            <div className="mob-sr-stat" key={k}>
              <div className="mob-sr-sl">{k}</div>
              <div className={"mob-sr-sn mono " + (칩색[k] || "")}>{상태별[k] ?? 0}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mob-body mob-sr-body">
        <section className="mob-card mob-sr-issue">
          <div className="mob-sr-t">시리얼 발급</div>

          <div className="mob-sr-f">
            <label>라벨 서식 (명의 · 제품군)</label>
            <div className="mob-sr-labels">
              {labels.length === 0 && <div className="dim">발급 가능한 서식이 없습니다</div>}
              {labels.slice(0, 40).map(l => (
                <button key={l.id}
                        className={"mob-sr-lab" + (고른라벨 === l.id ? " on" : "")}
                        onClick={() => set고른라벨(l.id)}>
                  <span className="mono code">{l.명의코드}-{l.제품군}</span>
                  <span className="nm">{l.모델명}</span>
                  <span className="mono dim">{l.가로mm ? `${l.가로mm}×${l.세로mm}` : ""}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mob-sr-2">
            <div className="mob-sr-f">
              <label>수량</label>
              <div className="mob-sr-qty">
                <button onClick={() => set수량(v => Math.max(1, v - 10))}>−</button>
                <div className="mono">{수량}</div>
                <button onClick={() => set수량(v => Math.min(2000, v + 10))}>+</button>
              </div>
            </div>
            <label className="mob-sr-f">제조년월
              <input type="month" value={제조년월}
                     onChange={e => set제조년월(e.target.value)} />
            </label>
          </div>

          <button className="mob-sr-go" disabled={!isAdmin || busy || !lab} onClick={발급}>
            {!isAdmin ? "조회 계정은 발급할 수 없습니다"
              : busy ? "발급 중…"
              : lab ? `${lab.명의코드}-${lab.제품군} 으로 ${수량}개 발급`
              : "서식을 고르세요"}
          </button>
          <div className="mob-sr-warn">
            시리얼은 한 번 나가면 되돌릴 수 없습니다 — 번호를 다시 쓰지 않는 것이 원칙입니다
          </div>
        </section>

        <section>
          <div className="mob-dt-sec-t">최근 발급 뭉치</div>
          <div className="mob-card">
            {(stats?.최근발급 || []).length === 0 && <div className="mob-empty">아직 없습니다</div>}
            {(stats?.최근발급 || []).map(b => (
              <div className="mob-sr-blk" key={b.id}>
                <div className="mob-sr-bm">
                  <div className="mono">
                    {b.명의코드}-{b.제품군}-{b.연도2}-
                    {String(b.시작번호).padStart(4, "0")} ~ {String(b.끝번호).padStart(4, "0")}
                  </div>
                  <div className="mob-sr-bs">
                    {b.명의} · {b.모델명} · {b.끝번호 - b.시작번호 + 1}장
                  </div>
                </div>
                <div className="mono dim">{(b.created_at || "").slice(5, 10)}</div>
              </div>
            ))}
          </div>
          <div className="mob-sr-note">
            라벨 인쇄는 프린터가 붙은 PC 에서 합니다
          </div>
        </section>
      </div>
    </div>
  );
}
