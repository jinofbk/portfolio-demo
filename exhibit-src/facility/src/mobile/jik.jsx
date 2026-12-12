/* 모바일 직생 현황 — 시안 "Equipment Mobile" 의 JIK / JIKSAENG DETAIL.
 *
 * 시안이 개편되면서 구조가 바뀌었다. 예전에는 카드를 눌러 그 자리에서 펼쳤는데,
 * 지금은 **카드를 누르면 상세 화면으로 들어간다**. 목록 카드는 얇은 막대와
 * `보유/필요` 만 얹어 훑기 좋게 줄었고, 자세한 것은 상세가 맡는다.
 *
 * 목록은 App 이 이미 불러온 `/jiksaeng_summary` 를 쓰고, 상세에 들어갈 때만
 * `/jiksaeng_summary/{id}/coverage` 를 부른다. 그 엔드포인트는 목록 카드의 숫자와
 * **같은 인자로** 계산한다 — 예전에 경쟁제품별로 따로 부르다가 카드는 '미보유 0'
 * 인데 목록엔 다섯 개가 나오는 모순이 있었다.
 */
import React, { useEffect, useMemo, useState } from "react";
import { api, errText } from "../lib/api.js";
import { STATUS_COLORS, fmtDate, fmtRemain } from "../lib/format.js";
import { 법인목록 } from "../lib/consts.js";
import { 증명서목록, 증명서찾기, 증명서주소, 증명서폴더 } from "../lib/jikcert.js";

const sk = (s) => "st-" + (STATUS_COLORS[s] || "미정");

/* 필요설비 한 줄의 색 — 무엇부터 손봐야 하는지 색으로 먼저 읽히게 */
const 상태색 = {
  미보유: "st-만료", 지금재교정: "st-만료", 교정임박: "st-임박",
  미확인: "st-미정", 계약: "st-유효", 면제: "st-유효", 보유: "st-유효",
};

const Icon = {
  back: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M19 12H5M12 19l-7-7 7-7" /></svg>
  ),
  list: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M4 6h16M4 12h16M4 18h10" /><circle cx="18" cy="18" r="2.5" /></svg>
  ),
  chev: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M9 18l6-6-6-6" /></svg>
  ),
};

/* 카드와 상세가 같이 쓰는 숫자 — 한 곳에서 뽑아야 두 화면이 안 갈라진다 */
function 셈(j) {
  const s = j.summary || {};
  const 필요 = s.필요 || 0;
  const 재교정 = (s.지금재교정 || 0) + (s.교정임박 || 0);
  // 계약이용·교정불요도 요건을 채운 것이다. 이걸 빼면 '필요 11 · 보유 7 · 재교정 0 ·
  // 미보유 0' 처럼 합이 안 맞아 보여, 나머지 4개가 어디 갔는지 알 수 없다.
  const 충족 = (s.보유 || 0) + (s.계약이용 || 0) + (s.교정불요 || 0);
  const 보유 = Math.max(0, 충족 - 재교정);
  const 미보유 = s.미보유 || 0;
  return { 필요, 보유, 재교정, 미보유, 폭: (n) => (필요 ? `${n / 필요 * 100}%` : "0%") };
}

/* 카드 오른쪽 아래 한 마디 — 이 품목에서 지금 걸리는 게 무엇인지 */
function 걸림(c) {
  if (c.미보유) return { 글: `미보유 ${c.미보유}종`, 색: "st-만료" };
  if (c.재교정) return { 글: `재교정 ${c.재교정}`, 색: "st-임박" };
  return { 글: "충족", 색: "st-유효" };
}

/* ─── 목록 ────────────────────────────────────────────── */
export function MobileJik({ jikList, onBack, onOpenJik, onAllItems }) {
  const [법인, set법인] = useState("일산");

  const 목록 = useMemo(
    () => jikList.filter(j => j.법인 === 법인)
      .sort((a, b) => (a.잔여일 ?? 9e9) - (b.잔여일 ?? 9e9)),
    [jikList, 법인]);

  const 요약 = useMemo(() => ({
    n: 목록.length,
    만료: 목록.filter(j => j.상태 === "만료").length,
    d30: 목록.filter(j => j.상태 === "임박(D-30)").length,
    미보유: 목록.reduce((a, j) => a + (j.summary?.미보유 || 0), 0),
  }), [목록]);

  return (
    <div className="mob-screen">
      <div className="mob-list-head">
        <div className="mob-bar">
          <button className="mob-icon" onClick={onBack}><Icon.back width="22" height="22" /></button>
          <div className="mob-bar-t">직접생산 현황</div>
          <div className="mob-seg">
            {법인목록.map(c => (
              <button key={c} className={법인 === c ? "on" : ""}
                      onClick={() => set법인(c)}>{c}</button>
            ))}
          </div>
          {/* 고시에 있는 경쟁제품 전부를 훑는 곳 — 아직 안 받은 품목을 볼 때 */}
          <button className="mob-icon" title="직접생산 품목 전체" onClick={onAllItems}>
            <Icon.list width="22" height="22" />
          </button>
        </div>
        <div className="mob-jik-sum">
          <span>갱신 대상 <b className="mono">{요약.n}</b></span>
          <span className="st-만료 soft">만료 {요약.만료}</span>
          <span className="st-임박 soft">D-30 {요약.d30}</span>
          <span className="st-만료 soft">미보유 {요약.미보유}종</span>
          {jikList[0]?.정답지경고 && <span className="sr-warn">{jikList[0].정답지경고}</span>}
        </div>
      </div>

      <div className="mob-body mob-list-body">
        {목록.length === 0 && <div className="mob-empty">{법인} 직접생산확인이 없습니다</div>}
        {목록.map(j => {
          const c = 셈(j);
          const g = 걸림(c);
          return (
            <button className="mob-jikcard" key={j.id} onClick={() => onOpenJik(j)}>
              <div className="mob-jikcard-main">
                <div className="mob-jik-no mono">
                  {j.matched_items?.map(m => "#" + m.경쟁제품번호).join(" ") || "매칭 없음"}
                  {j.제품군 ? " · " + j.제품군 : ""}
                </div>
                <div className="mob-jikcard-name">{j.대상명}</div>
                <div className="mob-jikcard-barrow">
                  <div className="mob-jik-bar thin">
                    <span className="have" style={{ width: c.폭(c.보유) }} />
                    <span className="recal" style={{ width: c.폭(c.재교정) }} />
                    <span className="miss" style={{ width: c.폭(c.미보유) }} />
                  </div>
                  <span className="mono dim">{c.보유}/{c.필요}</span>
                </div>
              </div>
              <div className="mob-jikcard-right">
                <div className={"mob-jik-dday " + sk(j.상태)}>{fmtRemain(j.잔여일)}</div>
                <div className={"mob-jikcard-miss " + g.색}>{g.글}</div>
              </div>
              <Icon.chev width="18" height="18" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─── 상세 ────────────────────────────────────────────── */
export function MobileJikDetail({ 행, onBack, onOpen, showToast }) {
  const [cov, setCov] = useState(null);
  const [err, setErr] = useState(null);
  const c = 셈(행);

  useEffect(() => {
    setCov(null); setErr(null);
    api(`/jiksaeng_summary/${행.id}/coverage`)
      .then(r => setCov(r.coverage || []))
      .catch(e => setErr(errText(e)));
  }, [행.id]);

  const [증명서, set증명서] = useState(null);
  useEffect(() => { 증명서목록().then(l => set증명서(증명서찾기(l, 행))); }, [행.id]);

  const 첫번호 = 행.matched_items?.[0]?.경쟁제품번호;
  const 세부 = (행.matched_items || []).reduce((a, m) => a + (m.세부제품수 || 0), 0);

  const 타일 = [
    { label: "필요", n: c.필요, cls: "" },
    { label: "보유", n: c.보유, cls: "st-유효" },
    { label: "재교정", n: c.재교정, cls: "st-임박" },
    { label: "미보유", n: c.미보유, cls: "st-만료" },
  ];

  // 숫자만 늘어놓으면 '그래서 어쩌라는 건지'가 안 남는다 — 한 문장으로 맺는다
  const 한마디 = c.미보유
    ? `필요 ${c.필요}종 중 ${c.미보유}종 미보유 · 갱신 전 확보 필요`
    : c.재교정
      ? `필요 ${c.필요}종 중 ${c.재교정}종 재교정 필요 · 갱신 전 성적서 확보`
      : `필요 ${c.필요}종 모두 확보됨`;

  const 행들 = [
    ["고시번호", 첫번호 ? `제${첫번호}호` : "—", true],
    ["군", 행.제품군 || "—", false],
    ["법인", 행.법인, false],
    ["세부품명", 세부 ? `세부품명 ${세부}종` : "—", false],
    ["발급", fmtDate(행.시작일), true],
    ["만료일", fmtDate(행.만료일), true],
  ];

  return (
    <div className="mob-screen">
      <div className="mob-jd-bar">
        <button className="mob-icon" onClick={onBack}><Icon.back width="22" height="22" /></button>
        <div className="mob-jd-title">
          <div className="mob-jik-no mono">
            {첫번호 ? "#" + 첫번호 : "매칭 없음"}
            {행.제품군 ? " · " + 행.제품군 : ""} · {행.법인}
          </div>
          <div className="mob-jd-name">{행.대상명}</div>
        </div>
        <span className={"mob-jd-dday mono " + sk(행.상태)}>{fmtRemain(행.잔여일)}</span>
      </div>

      <div className="mob-body mob-jd-body">
        <div className="mob-card mob-jd-sum">
          <div className="mob-jd-tiles">
            {타일.map(t => (
              <div className="mob-jd-tile" key={t.label}>
                <div className="mob-jd-tl">{t.label}</div>
                <div className={"mob-jd-tn mono " + t.cls}>{t.n}</div>
              </div>
            ))}
          </div>
          <div className="mob-jik-bar">
            <span className="have" style={{ width: c.폭(c.보유) }} />
            <span className="recal" style={{ width: c.폭(c.재교정) }} />
            <span className="miss" style={{ width: c.폭(c.미보유) }} />
          </div>
          <div className="mob-jd-say">{한마디}</div>
        </div>

        <div>
          <div className="mob-dt-sec-t">필요 설비 <span className="mono">{c.필요}</span></div>
          <div className="mob-card">
            {err && <div className="mob-jik-row dim">{err}</div>}
            {!cov && !err && <div className="mob-jik-row dim">불러오는 중…</div>}
            {(cov || []).map((x, i) => {
              const 첫 = x.매칭?.[0];
              const 색 = 상태색[x.대표상태] || "st-미정";
              return (
                <button key={i} className="mob-jik-row"
                        onClick={() => 첫 ? onOpen(첫.id)
                          : showToast("미보유 설비 — 등록하거나 계약이 필요합니다")}>
                  <span className={"mob-jik-dot " + 색} />
                  <span className="mob-jik-rn">{x.필요설비}</span>
                  <span className={"mob-jik-tag " + 색}>{x.대표상태}</span>
                  <span className="mono dim">{첫?.관리번호 || 첫?.식별번호 || "—"}</span>
                </button>
              );
            })}
            {cov?.length === 0 && <div className="mob-jik-row dim">필요설비 정보가 없습니다</div>}
          </div>
        </div>

        <div>
          <div className="mob-dt-sec-t">직접생산확인 증명서</div>
          <div className="mob-card">
            {!증명서 && <div className="mob-jik-row dim">불러오는 중…</div>}
            {증명서?.map(d => (
              <a key={d.경로} className="mob-jik-row" href={증명서주소(d)} target="_blank" rel="noreferrer">
                <span className="mob-jik-rn wrap">{d.파일}</span>
                <Icon.chev width="18" height="18" />
              </a>
            ))}
            {증명서?.length === 0 && (
              <div className="mob-jik-row dim">
                서류 모음({증명서폴더(행.법인)} 직접생산확인증명서)에 이 품목 이름이 든 파일이 없습니다</div>
            )}
          </div>
        </div>

        <div>
          <div className="mob-dt-sec-t">고시 정보</div>
          <div className="mob-card">
            {행들.map(([k, v, mono]) => (
              <div className="mob-jd-row" key={k}>
                <span>{k}</span><span className={mono ? "mono" : ""}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
