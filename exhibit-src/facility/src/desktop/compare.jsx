/* 데스크톱 설비 비교 — 시안 "Equipment Desktop" 의 COMPARE.
 *
 * 표의 뜻이 바뀌었다. 예전 행은 **고시가 요구하는 설비 이름**이었다. "이 이름을
 * 두 품목이 같이 요구한다"까지는 보였지만, 실사에서 실제로 걸리는 것은 그게
 * 아니다.
 *
 *   같은 실물(관리번호)을 전기군과 전자정보통신군에 겹쳐 등재할 수 없다.
 *
 * 그래서 행은 **실물 설비 한 대**다. 칸은 '그 품목에 등재되는가 + 그 설비의
 * 교정 상태'이고, 두 군 모두에 ●가 찍힌 행이 곧 충돌이다. 오른쪽 판정이 그
 * 결론을 한 낱말로 말한다.
 *
 * 등재할 실물이 없는 필요설비(미보유·계약이용·교정불요)도 행으로 남긴다.
 * 빼 버리면 "필요 12인데 행이 9개뿐"이 되어 무엇이 빠졌는지 알 수 없다.
 */
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../lib/api.js";
import { fmtRemain } from "../lib/format.js";

const 법인들 = [["", "전체"], ["파주", "파주"], ["일산", "일산"]];

/* 칸에 찍는 동그라미. 색이 곧 판정이라 범례와 1:1 로 맞춰 둔다 */
const 칸모양 = {
  유효:   "on ok",
  재교정: "on recal",
  미확인: "on unk",
  미보유: "on miss",
  계약:   "on soft",
  면제:   "on soft",
};

const 판정색 = {
  충돌: "st-만료", 미보유: "st-만료", 재교정: "st-임박",
  미확인: "st-미정", 계약: "st-상시", 면제: "st-상시",
  겸용: "st-유효", 유효: "st-유효",
};

export function DeskCompare({ showToast, onSelectEquipment, onOpenDoc }) {
  const [법인, set법인] = useState(() => localStorage.getItem("설비_cmp법인") ?? "일산");
  useEffect(() => { localStorage.setItem("설비_cmp법인", 법인); }, [법인]);

  const [후보, set후보] = useState([]);       // 고를 수 있는 직생 품목
  const [고른것, set고른것] = useState(null);  // null=아직 초기화 전
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [거르기, set거르기] = useState(() => new Set());   // 충돌만 / 겸용만 / 손볼것만

  useEffect(() => {
    api("/jiksaeng_summary")
      .then(d => set후보(d.items || []))
      .catch(e => showToast("직접생산 목록 실패: " + e.message));
  }, []);

  const 법인후보 = useMemo(
    () => 후보.filter(j => !법인 || j.법인 === 법인)
      .sort((a, b) => (a.잔여일 ?? 9e9) - (b.잔여일 ?? 9e9)),
    [후보, 법인]);

  // 법인을 바꾸면 고른 것도 그 법인 안으로 다시 잡는다.
  // 처음 열면 D-90 이내 — 갱신철에 실제로 들여다보는 것이 그것이다.
  useEffect(() => {
    if (!법인후보.length) { set고른것(new Set()); return; }
    const 임박 = 법인후보.filter(j => j.잔여일 != null && j.잔여일 <= 90).map(j => j.id);
    set고른것(new Set(임박.length ? 임박 : 법인후보.map(j => j.id)));
  }, [법인, 후보]);

  const 불러오기 = useCallback((ids) => {
    if (!ids.length) { setData(null); return; }
    setLoading(true);
    const p = new URLSearchParams({ ids: ids.join(",") });
    if (법인) p.set("법인", 법인);
    api(`/jiksaeng/compare?${p}`)
      .then(setData)
      .catch(e => showToast("불러오기 실패: " + e.message))
      .finally(() => setLoading(false));
  }, [법인, showToast]);

  useEffect(() => { if (고른것) 불러오기([...고른것]); }, [고른것, 불러오기]);

  const 토글 = (id) => set고른것(s => {
    const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n;
  });
  const 거르기토글 = (k) => set거르기(s => {
    const n = new Set(s); n.has(k) ? n.delete(k) : n.add(k); return n;
  });

  const cols = data?.columns || [];
  const 요약 = data?.요약 || {};

  // 아무것도 안 걸면 전부 — 걸린 것끼리는 OR (충돌만 AND 겸용만 은 늘 비어 버린다)
  const 행들 = useMemo(() => {
    const rows = data?.설비행 || [];
    if (!거르기.size) return rows;
    return rows.filter(r =>
      (거르기.has("충돌") && r.충돌)
      || (거르기.has("겸용") && r.kind === "설비" && r.품목수 >= 2)
      || (거르기.has("손볼것") && ["미보유", "재교정", "미확인"].includes(r.판정)));
  }, [data, 거르기]);

  // 군 묶음 띠 — 서버가 같은 군끼리 붙여 보내므로 이어진 열을 하나로 묶는다.
  // 군이 바뀌는 열도 같이 기억한다: 띠는 스크롤하면 화면 밖으로 나가지만
  // 세로 경계선은 남아 있어야 '여기서부터 다른 군' 이 계속 보인다.
  const [군띠, 군시작] = useMemo(() => {
    const out = [];
    const 시작 = new Set();
    cols.forEach((c, i) => {
      const g = c.제품군 || "군 미정";
      const 끝 = out[out.length - 1];
      if (끝 && 끝.label === g) 끝.n += 1;
      else { out.push({ label: g, n: 1 }); if (i > 0) 시작.add(i); }
    });
    return [out, 시작];
  }, [cols]);

  /* 띠·머리·행은 각각 다른 grid 다. 폭이 조금이라도 다르면 1fr 이 다르게 풀려
     군 띠가 엉뚱한 열 위에 얹힌다 — 그래서 폭을 열 수로 못 박아 셋을 같게 한다.
     (`min-width:max-content` 로 두면 줄마다 max-content 가 달라 어긋난다) */
  const 열폭 = 148, 이름폭 = 240, 판정폭 = 96;
  const 격자 = {
    gridTemplateColumns: `${이름폭}px repeat(${cols.length}, minmax(${열폭}px, 1fr)) ${판정폭}px`,
    minWidth: 이름폭 + cols.length * 열폭 + 판정폭,
  };

  return (
    <div className="dk-scroll dkc">
      {/* ── 고르는 곳 ── */}
      <div className="dkc-pick">
        <div className="dkc-pick-h">
          <div className="dkc-pick-t">비교할 직접생산 품목</div>
          <div className="dkj-seg">
            {법인들.map(([v, l]) => (
              <button key={l} className={법인 === v ? "on" : ""}
                      onClick={() => set법인(v)}>{l}</button>
            ))}
          </div>
          <div className="dk-spacer" />
          <button className="dkc-link" onClick={() => set고른것(new Set(
            법인후보.filter(j => j.잔여일 != null && j.잔여일 <= 90).map(j => j.id)))}>
            임박 D-90
          </button>
          <button className="dkc-link" onClick={() => set고른것(new Set(법인후보.map(j => j.id)))}>
            전체 선택
          </button>
          <button className="dkc-link" onClick={() => set고른것(new Set())}>해제</button>
        </div>

        <div className="dkc-chips">
          {법인후보.length === 0 && <span className="dkj-empty">직접생산확인이 없습니다</span>}
          {법인후보.map(j => {
            const on = !!고른것?.has(j.id);
            const no = j.matched_items?.[0]?.경쟁제품번호;
            return (
              <button key={j.id} className={"dkc-chip" + (on ? " on" : "")}
                      onClick={() => 토글(j.id)}>
                <span className="dkc-box">{on && (
                  <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="#fff"
                       strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" /></svg>
                )}</span>
                {no && <span className="dkc-no mono">#{no}</span>}
                <span className="dkc-nm">{j.대상명}</span>
                <span className="dkc-sub">{j.법인} · 필요 {j.summary?.필요 ?? 0}</span>
              </button>
            );
          })}
        </div>

        <div className="dkc-stat">
          <span><b className="mono">{고른것?.size || 0}</b>품목 선택</span>
          <span>설비 <b className="mono">{요약.설비 ?? 0}</b>대</span>
          <span>군 내 겸용 <b className="mono st-유효">{요약.겸용 ?? 0}</b>대</span>
          <span>미보유 <b className="mono st-임박">{요약.미보유 ?? 0}</b>종</span>
          <div className="dk-spacer" />
          {[["충돌", "충돌만"], ["겸용", "겸용만"], ["손볼것", "미보유·재교정만"]].map(([k, l]) => (
            <label key={k} className="dkc-chk">
              <input type="checkbox" checked={거르기.has(k)} onChange={() => 거르기토글(k)} />
              {l}
            </label>
          ))}
        </div>
      </div>

      {/* ── 결론 한 줄 ── */}
      {data && cols.length > 0 && (
        <div className={"dkc-verdict" + (요약.충돌 ? " bad" : " ok")}>
          <div className="dkc-v-n mono">{요약.충돌 ?? 0}</div>
          <div className="dkc-v-t">
            <b>{요약.충돌 ? "건 · 군 간 충돌" : "군 간 충돌 없음"}</b>
            <span>
              전기군 ↔ 전자정보통신군 사이에 같은 설비(관리번호)를 겹쳐 등재할 수 없습니다.
              두 군 모두에 ●가 찍힌 행이 충돌입니다. 설계프로그램(CAD)은 고시 제15조 단서에 따라 예외입니다.
            </span>
          </div>
          {요약.충돌 > 0 && (
            /* 위 '충돌만' 칩과 같은 거르기 — 켜져 있으면 끄는 단추로 바뀐다 */
            <button className="dkc-v-go" onClick={() => set거르기(s => s.has("충돌") ? new Set() : new Set(["충돌"]))}>
              {거르기.has("충돌") ? "전부 보기" : "충돌만 보기"}
            </button>
          )}
        </div>
      )}

      {loading && <div className="dkj-empty">계산 중…</div>}
      {!loading && (!data || cols.length === 0) && (
        <div className="dkc-empty">비교할 품목을 하나 이상 고르세요.</div>
      )}

      {!loading && data && cols.length > 0 && (
        <>
          <div className="dkc-legend">
            행 = 실물 설비(관리번호) · ● 등재 ·
            <span className="st-유효"> ●유효</span>
            <span className="st-임박"> ●재교정</span>
            <span className="st-만료"> ●미보유(점선)</span>
            <span className="dim"> ○계약·교정불요</span> ·
            <b className="st-만료"> 붉은 행 = 군 간 충돌</b>
          </div>

          <div className="dkc-table">
            <div className="dkc-band" style={격자}>
              <span className="dkc-stick" />
              {군띠.map((g, i) => (
                <span key={i} className="dkc-band-c" data-gun={g.label}
                      style={{ gridColumn: `span ${g.n}` }}>
                  <span className="dkc-band-l">{g.label} <b className="mono">{g.n}</b></span>
                </span>
              ))}
              <span />
            </div>

            <div className="dkc-head" style={격자}>
              <span className="dkc-corner">설비 ＼ 품목</span>
              {cols.map((c, i) => (
                <span className="dkc-col" key={c.id} data-gs={군시작.has(i) ? "1" : undefined}>
                  <button className="dkc-col-b" title={`${c.대상명} · ${c.법인}`}
                          onClick={() => onSelectEquipment(c.id)}>
                    <b>{c.대상명}</b>
                    <em className="mono">{c.법인} · {fmtRemain(c.잔여일)}</em>
                    <em>
                      <span className="st-유효">{c.보유}</span>
                      <span className="dim"> / {c.필요}</span>
                      {c.충돌 > 0 && <span className="st-만료"> · 충돌 {c.충돌}</span>}
                    </em>
                  </button>
                  {c.item_id != null && (
                    <button className="dkc-col-src" onClick={() => onOpenDoc(c.item_id)}>
                      원문{c.고시쪽 ? ` p.${c.고시쪽}` : ""}
                    </button>
                  )}
                </span>
              ))}
              <span className="dkc-corner right">판정</span>
            </div>

            {행들.length === 0 && (
              <div className="dkj-empty">
                {!data.설비행
                  /* 서버가 옛 응답을 주면 표가 통째로 비는데, 그때 '조건에 맞는 행이
                     없다'고 하면 데이터 문제로 오해하게 된다. 원인을 그대로 적는다. */
                  ? "서버 응답에 설비행이 없습니다 — 서버를 재시작해야 합니다"
                  : 거르기.size
                    ? "거른 조건에 맞는 행이 없습니다"
                    : "고른 품목에 매칭되는 설비가 없습니다"}
              </div>
            )}
            {행들.map(r => (
              <div key={r.key || (r.설비id ?? r.이름)}
                   className={"dkc-row" + (r.충돌 ? " conflict" : "")} style={격자}>
                <button className="dkc-eq"
                        onClick={() => r.설비id
                          ? onSelectEquipment(r.설비id)
                          : showToast(`${r.이름} — 등재할 실물이 없습니다 (${r.판정})`)}>
                  <span className="dkc-eq-n">{r.이름}</span>
                  <span className={"dkc-eq-s mono " + 판정색[r.판정]}>
                    {r.관리번호 || r.식별번호 || "실물 없음"}
                    {r.군들?.length ? " · " + r.군들.join("+") : ""}
                  </span>
                </button>
                {cols.map((c, i) => {
                  const cell = r.cells[String(c.id)];
                  return (
                    <span className="dkc-cell" key={c.id} title={cell?.필요설비 || ""}
                          data-gs={군시작.has(i) ? "1" : undefined}>
                      <i className={cell ? 칸모양[cell.상태] || "on unk" : ""} />
                    </span>
                  );
                })}
                <span className="dkc-cell">
                  <span className={"dkc-vd " + 판정색[r.판정]}>
                    {r.판정}{r.판정 === "겸용" ? ` ${r.품목수}` : ""}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
