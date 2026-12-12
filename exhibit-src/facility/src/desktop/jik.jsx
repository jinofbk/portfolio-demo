/* 데스크톱 직생 현황 — 시안 "Equipment Desktop" 의 JIKSAENG.
 *
 * 구조가 크게 바뀌었다. 예전에는 한 화면에 카드가 쭉 늘어서고 각 카드를 펼쳐
 * 필요설비를 보는 식이었다. 카드가 열댓 장이면 스크롤이 길어져, 어느 품목을
 * 보고 있었는지 놓치기 쉬웠다.
 *
 * 시안은 좌우로 나눈다.
 *   왼쪽  — 품목 목록. 얇은 3색 막대와 필요/보유/재교정/미보유 숫자만.
 *   오른쪽 — 고른 품목 하나의 상세. 타일 넷 + 고시 필요설비 표.
 * 둘이 각자 스크롤하므로 왼쪽에서 자리를 잃지 않는다.
 *
 * 숫자는 목록·상세가 같아야 한다. 그래서 상세도 카드와 **같은 인자로** 계산하는
 * `/jiksaeng_summary/{id}/coverage` 를 쓴다. 예전에 경쟁제품별 엔드포인트를 따로
 * 부르다가 카드는 '미보유 0' 인데 펼치면 다섯 줄이 나오는 모순이 있었다.
 *
 * '근거'에 대하여
 * ---------------
 * 시안의 [고시 원문 p.N] 버튼은 목업 값이었다. 지금은 진짜다 — 관보 PDF 를
 * 훑어 【경쟁제품】머리의 위치를 찾아 두었으므로(`scripts/gosi_pdf.py`),
 * `고시 원문 #169 p.824` 처럼 인용할 수 있는 좌표를 찍는다. 누르면 그 품목의
 * 근거 화면이 열리고, 거기서 **관보 원본 쪽만 오려 낸 PDF** 를 받을 수 있다.
 * 화면 인쇄물은 우리가 정리한 것이라 '편집본'으로 보일 수 있어서, 실태조사·
 * 갱신 서류에 붙일 것은 그 원본 PDF 다.
 */
import React, { useEffect, useMemo, useState } from "react";
import { api, errText } from "../lib/api.js";
import { 증명서목록, 증명서찾기, 증명서주소, 증명서폴더 } from "../lib/jikcert.js";
import { fmtDate, fmtRemain } from "../lib/format.js";
import { 법인목록 } from "../lib/consts.js";
import { DocViewModal } from "./renewal.jsx";

const 상태색 = {
  "만료": "var(--st-만료)", "임박(D-30)": "var(--st-임박)",
  "주의(D-90)": "var(--st-주의)", "유효": "var(--st-유효)",
  "상시유효": "var(--st-상시)", "미정": "var(--st-미정)",
};

/* 필요설비 한 줄의 판정색 — 무엇부터 손봐야 하는지 색으로 먼저 읽히게 */
const 판정 = {
  미보유:   ["st-만료", "미보유"],
  지금재교정: ["st-만료", "지금 재교정"],
  교정임박: ["st-임박", "교정임박"],
  미확인:   ["st-미정", "만료일 미확인"],
  계약:     ["st-상시", "계약이용"],
  면제:     ["st-상시", "교정불요"],
  보유:     ["st-유효", "보유"],
};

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

export function DeskJik({ jikList, initialId, onOpenEquipment, onOpenDoc, onGo, showToast }) {
  const [법인, set법인] = useState(() => {
    const 첫 = jikList.find(j => j.id === initialId);
    return 첫 ? 첫.법인 : (localStorage.getItem("설비_jik법인") || "일산");
  });
  useEffect(() => { localStorage.setItem("설비_jik법인", 법인); }, [법인]);

  const [정렬, set정렬] = useState(() => localStorage.getItem("설비_jik정렬") || "임박");
  useEffect(() => { localStorage.setItem("설비_jik정렬", 정렬); }, [정렬]);

  const 목록 = useMemo(() => {
    const 임박 = (a, b) => (a.잔여일 ?? 9e9) - (b.잔여일 ?? 9e9);
    const 번호 = j => Number(j.matched_items?.[0]?.경쟁제품번호) || 9e9;
    const 비교 = {
      임박,
      이름: (a, b) => (a.대상명 || "").localeCompare(b.대상명 || "", "ko"),
      번호: (a, b) => 번호(a) - 번호(b) || 임박(a, b),
      미보유: (a, b) => (b.summary?.미보유 || 0) - (a.summary?.미보유 || 0) || 임박(a, b),
    }[정렬] || 임박;
    return jikList.filter(j => j.법인 === 법인).sort(비교);
  }, [jikList, 법인, 정렬]);

  const [선택id, set선택id] = useState(initialId ?? null);
  // 법인을 바꾸거나 목록이 새로 오면, 고른 품목이 그 목록에 없을 수 있다 —
  // 그때는 맨 위(가장 급한 것)로 되돌린다. 빈 오른쪽 화면을 남기지 않는다.
  useEffect(() => {
    if (!목록.length) { set선택id(null); return; }
    if (!목록.some(j => j.id === 선택id)) set선택id(목록[0].id);
  }, [목록, 선택id]);

  const 현재 = 목록.find(j => j.id === 선택id) || null;

  // 발급받은 증명서 PDF — 서류 모음에서 이름으로 찾는다 (lib/jikcert.js)
  const [증명서들, set증명서들] = useState([]);
  useEffect(() => { 증명서목록().then(set증명서들); }, []);

  const 요약 = useMemo(() => ({
    n: 목록.length,
    미보유: 목록.reduce((a, j) => a + (j.summary?.미보유 || 0), 0),
  }), [목록]);

  return (
    <div className="dk-fill dkj">
      <div className="dkj-list">
        <div className="dkj-list-h">
          <div className="dkj-seg">
            {법인목록.map(c => (
              <button key={c} className={법인 === c ? "on" : ""}
                      onClick={() => set법인(c)}>{c}</button>
            ))}
          </div>
          <select className="dkj-sort" value={정렬} onChange={e => set정렬(e.target.value)}
                  title="목록 정렬">
            <option value="임박">갱신 임박순</option>
            <option value="이름">품목명순</option>
            <option value="번호">경쟁제품번호순</option>
            <option value="미보유">미보유 많은순</option>
          </select>
          <div className="dk-spacer" />
          <a className="dk-btn ghost sm" href={"/jiksaeng/silsa-report?법인=" + encodeURIComponent(법인)}
             title={`${법인} 직접생산확인 전 품목 — 필요설비와 보유 실물(관리번호·모델·교정 만료), 겹치는 설비, 확인할 것`}>
            실사 준비 엑셀</a>
          <span className="dkj-count">
            {요약.n}품목 · 미보유 <b>{요약.미보유}</b>종
          </span>
          {jikList[0]?.정답지경고 && <span className="sr-warn">{jikList[0].정답지경고}</span>}
        </div>
        <div className="dkj-list-b">
          {목록.length === 0 && <div className="dkj-empty">{법인} 직접생산확인이 없습니다</div>}
          {목록.map(j => {
            const c = 셈(j);
            return (
              <button key={j.id} className={"dkj-card" + (j.id === 선택id ? " on" : "")}
                      onClick={() => set선택id(j.id)}>
                <div className="dkj-card-h">
                  <span className="dkj-no mono">
                    {j.matched_items?.map(m => "#" + m.경쟁제품번호).join(" ") || "매칭 없음"}
                    {j.제품군 ? " · " + j.제품군 : ""}
                  </span>
                  <span className="mono b" style={{ color: 상태색[j.상태] }}>{fmtRemain(j.잔여일)}</span>
                </div>
                <div className="dkj-card-n">{j.대상명}</div>
                <div className="dkj-bar">
                  <span className="have" style={{ width: c.폭(c.보유) }} />
                  <span className="recal" style={{ width: c.폭(c.재교정) }} />
                  <span className="miss" style={{ width: c.폭(c.미보유) }} />
                </div>
                <div className="dkj-card-f">
                  <span>필요 <b>{c.필요}</b></span>
                  <span>보유 <b className="st-유효">{c.보유}</b></span>
                  <span>재교정 <b className="st-임박">{c.재교정}</b></span>
                  <span>미보유 <b className="st-만료">{c.미보유}</b></span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {현재
        ? <JikDetail key={현재.id} 행={현재} 증명서들={증명서들} onOpenEquipment={onOpenEquipment}
                     onOpenDoc={onOpenDoc} onGo={onGo} showToast={showToast} />
        : <div className="dkj-detail"><div className="dkj-empty">품목을 고르세요</div></div>}
    </div>
  );
}

function JikDetail({ 행, 증명서들, onOpenEquipment, onOpenDoc, onGo, showToast }) {
  const [cov, setCov] = useState(null);
  const [err, setErr] = useState(null);
  const [생성중, set생성중] = useState(false);
  const [보기, set보기] = useState(false);
  const c = 셈(행);

  useEffect(() => {
    setCov(null); setErr(null);
    api(`/jiksaeng_summary/${행.id}/coverage`)
      .then(r => setCov(r.coverage || []))
      .catch(e => setErr(errText(e)));
  }, [행.id]);

  const 품목들 = 행.matched_items || [];
  const 세부 = 품목들.reduce((a, m) => a + (m.세부제품수 || 0), 0);

  const 증명서 = 증명서찾기(증명서들, 행);

  // 보유목록확인서 — 이 직생확인 한 건에 대한 서류만 뽑는다
  const 서류생성 = async () => {
    set생성중(true);
    try {
      const blob = await api("/documents/bulk", {
        as: "blob",
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ equipment_ids: [행.id], forms: ["보유목록확인서"] }),
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `보유목록확인서_${행.대상명}_${new Date().toISOString().slice(0, 10)}.zip`;
      document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(url);
      showToast("보유목록확인서 생성 완료");
    } catch (e) { showToast("생성 실패: " + e.message); }
    finally { set생성중(false); }
  };

  const 타일 = [
    ["고시 필요설비", c.필요, "var(--text)"],
    ["보유", c.보유, "var(--st-유효)"],
    ["재교정 필요", c.재교정, "var(--st-임박)"],
    ["미보유", c.미보유, "var(--st-만료)"],
  ];

  return (
    <div className="dkj-detail">
      <div className="dkj-top">
        <div className="dkj-top-t">
          <div className="dkj-no mono">
            {품목들.map(m => "#" + m.경쟁제품번호).join(" · ") || "매칭 없음"}
            {행.제품군 ? " · " + 행.제품군 : ""} · {행.법인}
            {세부 ? ` · 세부품명 ${세부}종` : ""}
          </div>
          <div className="dkj-name">{행.대상명}</div>
          <div className="dkj-sub">
            발급 <b className="mono">{fmtDate(행.시작일)}</b>
            <span className="sep">·</span>
            만료 <b className="mono" style={{ color: 상태색[행.상태] }}>{fmtDate(행.만료일)}</b>
            <span className="sep">·</span>
            <b className="mono" style={{ color: 상태색[행.상태] }}>{fmtRemain(행.잔여일)}</b>
          </div>
        </div>
        <div className="dkj-acts">
          {/* 근거 — 시안의 'p.N' 은 우리 데이터에 없는 값이라 경쟁제품번호로 짚는다 */}
          {품목들.map(m => (
            <button key={m.id} className="dkj-src" onClick={() => onOpenDoc(m.id)}
                    title={`${m.분류명} — 고시 근거 · 관보 원본 해당 쪽 PDF`}>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor"
                   strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                <path d="M14 3v6h6" /></svg>
              고시 원문 #{m.경쟁제품번호}
              {m.고시쪽 ? <em className="dkj-pg">p.{m.고시쪽}</em> : null}
            </button>
          ))}
          {증명서.map((d, i) => (
            <a key={d.경로} className="dk-btn ghost sm" href={증명서주소(d)} target="_blank" rel="noreferrer"
               title={`서류 모음 — ${d.파일}`}>
              증명서 보기{증명서.length > 1 ? ` ${i + 1}` : ""}</a>
          ))}
          {!증명서.length && (
            <button className="dk-btn ghost sm" disabled
                    title={`서류 모음(06_자사 서류\\${증명서폴더(행.법인)}\\직접생산확인증명서)에 '${행.대상명}' 이름이 든 파일이 없습니다`}>
              증명서 없음</button>
          )}
          {/* 새로 발급받으면 발급일·만료일을 여기서 고친다 — 전엔 PC 에서 이 행을 여는 길이 없었다 */}
          <button className="dk-btn ghost sm" onClick={() => onOpenEquipment(행.id)}>정보 고치기</button>
          <button className="dk-btn ghost sm" onClick={() => onGo("compare")}>설비 비교</button>
          <button className="dk-btn ghost sm" onClick={() => onGo("renewal")}>갱신 서류</button>
          <button className="dk-btn ghost sm" onClick={() => set보기(true)}>보유목록확인서 보기</button>
          {보기 && <DocViewModal view={{ id: 행.id, form: "보유목록확인서", title: `${행.대상명} — 보유목록확인서` }}
                                 onClose={() => set보기(false)} />}
          <button className="dk-btn ink sm" disabled={생성중} onClick={서류생성}>
            {생성중 ? "생성 중…" : "보유목록확인서 생성"}
          </button>
        </div>
      </div>

      <div className="dkj-tiles">
        {타일.map(([label, n, color]) => (
          <div className="dkj-tile" key={label}>
            <div className="dkj-tile-l">{label}</div>
            <div className="dkj-tile-n mono" style={{ color }}>{n}</div>
          </div>
        ))}
      </div>

      <div className="dkj-table">
        <div className="dkj-row head">
          <span>고시 필요설비</span><span>판정</span><span>관리번호</span>
          <span>보유 설비</span><span>교정만료</span>
        </div>
        {err && <div className="dkj-empty">{err}</div>}
        {!cov && !err && <div className="dkj-empty">불러오는 중…</div>}
        {cov?.length === 0 && <div className="dkj-empty">필요설비 정보가 없습니다</div>}
        {(cov || []).map((x, i) => {
          const [색, 글] = 판정[x.대표상태] || ["st-미정", x.대표상태];
          const 첫 = x.매칭?.[0];
          const 더 = (x.매칭?.length || 0) - 1;
          return (
            <button key={i} className="dkj-row"
                    onClick={() => 첫 ? onOpenEquipment(첫.id)
                      : showToast("미보유 — 설비를 등록하거나 외주계약으로 처리해야 합니다")}>
              <span className="dkj-need" title={x.설명 || x.필요설비}>{x.필요설비}</span>
              <span><span className={"dkj-tag " + 색}>{글}</span></span>
              <span className="mono dim">{첫?.관리번호 || 첫?.식별번호 || "—"}</span>
              <span className="dkj-eq">
                {첫?.대상명 || "—"}
                {더 > 0 && <em> 외 {더}</em>}
              </span>
              <span className="mono dim">{첫 ? fmtDate(첫.만료일) : "—"}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
