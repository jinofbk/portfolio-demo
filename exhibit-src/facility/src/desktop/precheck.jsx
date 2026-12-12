/* 신규 직생 사전진단 — 품목 여러 개를 넣으면 법인별로 될지 안 될지 한 표로.
 *
 * '직생 품목 찾기'는 고른 품목 하나의 설비 대조까지만 한다. 신규 신청은 설비보다 먼저
 * 공장(업종코드·면적)에서 갈리므로 공장·인력·설비를 함께 판정한다 (scripts/routers/jik_precheck.py).
 *
 * 판정은 후보를 거르는 용도다. 그래서 줄을 펼치면 판정 근거와 고시 문구를 바로 보이고,
 * 고시 원문 버튼을 나란히 둔다 — 최종 판단은 원문으로 한다.
 *
 * 보고 출력은 둘이다. 인쇄(PDF)는 화면과 다른 전용 종이 양식(Report)을 body 바로 아래에
 * 그려 두고 인쇄할 때만 그것만 보이게 한다. 엑셀은 서버가 만든다.
 */
import { LoadError, useLoadError } from "../ui/load-error.jsx";
import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { api, errText } from "../lib/api.js";

const 판정색 = {
  "가능": "st-유효", "이미 보유": "st-상시", "확인 필요": "st-임박",
  "보강 필요": "st-주의", "불가": "st-만료", "고시에 없음": "st-미정",
};
const 저장키 = "설비_precheck입력";
const 서류구분 = ["공장등록", "사업자등록", "조직도", "4대보험", "SW인력", "사업장", "전기사용", "기타"];

function Tag({ 값 }) {
  return <span className={"dkj-tag " + (판정색[값] || "st-미정")}>{값}</span>;
}

/* 근거 서류 목록 — 4대보험·SW 자격 서류는 개인정보가 있어 관리자만 연다 (서버도 막는다) */
function DocLinks({ 서류, isAdmin, onDelete }) {
  if (!서류?.length) return <div className="dkp-docs dim">올린 서류 없음</div>;
  return (
    <div className="dkp-docs">
      {서류.map(d => (
        <div key={d.id} className="dkp-doc">
          <span className="dkp-doc-g">{d.구분}</span>
          {d.보호 && !isAdmin
            ? <span title="개인정보가 있어 관리자만 열 수 있음">{d.original_name} (관리자만)</span>
            : <a href={`/jiksaeng/factory_files/${d.id}`} target="_blank" rel="noreferrer">{d.original_name}</a>}
          {d.기준일 && <em className="mono">{d.기준일}</em>}
          {onDelete && <button className="dkp-doc-x" title="삭제" onClick={() => onDelete(d)}>×</button>}
        </div>
      ))}
    </div>
  );
}

export function DeskPrecheck({ isAdmin, userName, onOpenEquipment, onOpenDoc, showToast }) {
  const [입력, set입력] = useState(() => localStorage.getItem(저장키) || "");
  const [질의, set질의] = useState("");
  const [data, setData] = useState(null);
  const [err, setErr] = useState(null);
  const [중, set중] = useState(false);
  const [펼침, set펼침] = useState(null);
  const [공장열림, set공장열림] = useState(false);
  const [상세포함, set상세포함] = useState(true);
  const [출력법인, set출력법인] = useState("");  // "" = 둘 다

  const [이름들, set이름들] = useState([]);
  const [고름, set고름] = useState("");
  const [전체열림, set전체열림] = useState(false);
  useEffect(() => { api("/jiksaeng/precheck/names").then(x => Array.isArray(x) && set이름들(x)).catch(() => {}); }, []);

  // 드롭다운에서 고른 세부품명을 입력 칸에 덧붙인다 — 이미 있으면 그대로
  const 덧붙이기 = (이름) => {
    const 있는 = 입력.split(/[,，;\n\t]+/).map(s => s.trim()).filter(Boolean);
    if (!있는.includes(이름)) set입력([...있는, 이름].join(", "));
    set고름("");
  };

  const 진단 = async (q = 입력) => {
    set입력(q);
    localStorage.setItem(저장키, q);
    set중(true); setErr(null); set펼침(null);
    try {
      setData(await api("/jiksaeng/precheck?q=" + encodeURIComponent(q)));
      set질의(q);
    }
    catch (e) { setErr(errText(e)); }
    finally { set중(false); }
  };

  // 공장·서류를 고친 뒤에는 진단을 다시 — 보고서에 옛 값이 나가면 안 된다
  const 다시 = () => { if (data) 진단(); };

  const 인쇄 = () => {
    document.body.classList.add("printing-precheck");
    window.addEventListener("afterprint",
      () => document.body.classList.remove("printing-precheck"), { once: true });
    window.print();
  };

  const 있음 = data && data.rows.length > 0;

  return (
    <div className="dk-scroll dkp">
      <div className="dkp-input">
        <div className="dkp-input-l">
          <input className="dkp-pick" list="dkp-names" value={고름}
                 placeholder={`품목 골라 넣기 — 글자를 치면 세부품명 ${이름들.length}개 중에서 찾아 줌`}
                 onChange={e => { const v = e.target.value; 이름들.includes(v) ? 덧붙이기(v) : set고름(v); }} />
          <datalist id="dkp-names">{이름들.map(n => <option key={n} value={n} />)}</datalist>
          <textarea rows={3} value={입력} onChange={e => set입력(e.target.value)}
                    placeholder="세부품명을 쉼표나 줄바꿈으로 — 예: 신호등주, 철제가로등주, 정보인프라구축서비스" />
        </div>
        <div className="dkp-input-r">
          <button className="dk-btn accent" disabled={중 || !입력.trim()} onClick={() => 진단()}>
            {중 ? "진단 중…" : "진단"}
          </button>
          <button className="dk-btn ghost sm" onClick={() => set공장열림(v => !v)}>공장·인력·서류</button>
          <button className={"dk-btn sm " + (전체열림 ? "ink" : "ghost")} onClick={() => set전체열림(v => !v)}>전체 품목 분석</button>
        </div>
      </div>

      {공장열림 && <FactoryPanel isAdmin={isAdmin} showToast={showToast} onSaved={다시} />}
      {전체열림 && <AllPanel onDiagnose={진단} />}
      {err && <div className="dkj-empty">{err}</div>}

      {있음 && (
        <>
          <div className="dkp-out">
            <label className="dkp-chk">
              <input type="checkbox" checked={상세포함} onChange={e => set상세포함(e.target.checked)} />
              품목별 근거 포함
            </label>
            <select className="dkp-corp-sel" value={출력법인} onChange={e => set출력법인(e.target.value)}
                    title="보고서에 실을 법인">
              <option value="">파주·일산 둘 다</option>
              {data.법인들.map(b => <option key={b} value={b}>{b}만</option>)}
            </select>
            <button className="dk-btn ink sm" onClick={인쇄}>보고서 인쇄 · PDF</button>
            <a className="dk-btn ghost sm" href={"/jiksaeng/precheck/excel?q=" + encodeURIComponent(질의) + (출력법인 ? "&법인=" + encodeURIComponent(출력법인) : "")}>엑셀</a>
          </div>
          <Recal data={data} onOpenEquipment={onOpenEquipment} />
          <div className="dkp-table">
            <div className="dkp-row head">
              <span>품목</span>
              {data.법인들.map(b => <span key={b}>{b}</span>)}
            </div>
            {data.rows.map((r, i) => (
              <React.Fragment key={i}>
                <button className={"dkp-row" + (펼침 === i ? " on" : "")}
                        onClick={() => set펼침(펼침 === i ? null : i)}>
                  <span className="dkp-name">
                    <b>{r.세부품명 || r.입력}</b>
                    <em className="mono">
                      {r.세부품명번호 || ""}
                      {r.경쟁제품번호 ? ` · #${r.경쟁제품번호} ${r.분류명}` : ""}
                    </em>
                    {r.item_id != null && !r.규칙정리됨 && <em className="dkp-auto">자동 대조 — 설비 이름이 달라 '없음'으로 나올 수 있음</em>}
                  </span>
                  {data.법인들.map(b => (
                    <span key={b} className="dkp-cell">
                      <Tag 값={r.결과[b].판정} />
                      <em>{(r.결과[b].이유 || []).slice(0, 2).join(" · ")}
                        {(r.결과[b].이유 || []).length > 2 ? ` 외 ${r.결과[b].이유.length - 2}` : ""}</em>
                    </span>
                  ))}
                </button>
                {펼침 === i && r.item_id != null && (
                  <Detail r={r} 법인들={data.법인들} 서류={data.서류} isAdmin={isAdmin}
                          onOpenEquipment={onOpenEquipment} onOpenDoc={onOpenDoc} />
                )}
              </React.Fragment>
            ))}
          </div>
          <div className="dkp-foot">
            후보를 거르는 용도입니다. 신청 전에는 고시 원문으로 확인하세요.
            보유 설비 비고에 '미확인'이 있으면 '확인 필요'로 나오며, 실물 확인 후 비고를 고치면 풀립니다.
          </div>
          {/* 법인 하나만 고르면 보고서 전체(요약·조치·근거·자료 기준)가 그 법인 것만 — 법인들만 줄이면 된다 */}
          {createPortal(<Report data={출력법인 && data.법인들.includes(출력법인) ? { ...data, 법인들: [출력법인] } : data}
                                상세포함={상세포함} userName={userName} />, document.body)}
        </>
      )}
    </div>
  );
}

/* 진단한 품목들에 걸린 재교정 대상 — 필요설비 한 줄에 유효한 설비가 하나도 없을 때만
 * (만료·D-90 임박뿐) 그 설비를 모은다. 다른 유효 설비로 메워지는 줄은 안 셈.
 * 세부 유형이 있는 품목은 판정 기준 유형만 본다. */
function Recal({ data, onOpenEquipment }) {
  const 모음 = new Map();
  data.rows.forEach(r => data.법인들.forEach(b => {
    const x = r.결과?.[b];
    (x?.유형 || []).filter(t => !x.가장나은유형 || t.이름 === x.가장나은유형).forEach(t => t.설비.forEach(n => {
      if (!n.설비.length || n.설비.some(s => !["만료", "임박"].includes(s.우선순위))) return;
      // 한 줄은 한 대만 살리면 된다 — 만료일이 가장 늦은 것(가장 최근까지 교정된 것)
      const s = n.설비.reduce((a, c) => ((c.만료일 || "") > (a.만료일 || "") ? c : a));
      const k = b + "|" + s.id;
      if (!모음.has(k)) 모음.set(k, { ...s, 법인: b, 품목: new Set(), 같은종류: 0 });
      모음.get(k).품목.add(r.세부품명 || r.입력);
      모음.get(k).같은종류 = Math.max(모음.get(k).같은종류, n.설비.length - 1);
    }));
  }));
  const 줄 = [...모음.values()].sort((a, c) => a.법인.localeCompare(c.법인) || (a.잔여일 ?? 0) - (c.잔여일 ?? 0));
  if (!줄.length) return null;
  return (
    <div className="dkp-table">
      <div className="dkp-row head"><span>재교정 필요 설비 {줄.length}대 — 진단한 품목 기준</span></div>
      {줄.map(s => (
        <div key={s.법인 + s.id} className="dkp-line">
          <span>{s.법인} · <a onClick={() => onOpenEquipment(s.id)} style={{ cursor: "pointer", textDecoration: "underline" }}>
            {s.대상명}{s.모델 ? ` ${s.모델}` : ""}</a> <em className="mono">{s.관리번호 || ""}</em></span>
          <span className={"dkj-tag " + (s.우선순위 === "만료" ? "st-만료" : "st-임박")}>{s.우선순위}</span>
          <em>{s.우선순위 === "만료" ? `만료 ${s.만료일}` : `${s.만료일} 만료 예정 (D-${s.잔여일})`} · {[...s.품목].join(", ")}
            {s.같은종류 > 0 && <i>같은 종류 {s.같은종류}대 더 있음 — 이 한 대만 하면 됨</i>}</em>
        </div>
      ))}
    </div>
  );
}

function Detail({ r, 법인들, 서류, isAdmin, onOpenEquipment, onOpenDoc }) {
  const 고시 = r.고시 || {};
  return (
    <div className="dkp-detail">
      <div className="dkp-gosi">
        <button className="dkj-src" onClick={() => onOpenDoc(r.item_id)}>
          고시 원문 #{r.경쟁제품번호}
          {r.원문쪽?.고시쪽 ? <em className="dkj-pg">p.{r.원문쪽.고시쪽}</em> : null}
        </button>
        {!r.규칙정리됨 && <span className="dkp-warn">설비표 자동 추출 — 원문과 대조 전</span>}
        <dl>
          <dt>공장</dt><dd>{고시.공장 || "못 읽음"}</dd>
          <dt>인력</dt><dd>{고시.인력 || "못 읽음"}</dd>
          <dt>설비 임차</dt><dd>{고시.임차 || "못 읽음"}</dd>
          {고시.필수공정 && <><dt>필수공정</dt><dd>{고시.필수공정}</dd></>}
          {고시.기타 && <><dt>기타</dt><dd>{고시.기타}</dd></>}
        </dl>
      </div>
      <div className="dkp-corps">
        {법인들.map(b => {
          const x = r.결과[b];
          return (
            <div key={b} className="dkp-corp">
              <h4>{b} <Tag 값={x.판정} /></h4>
              {(x.메모 || []).map((m, i) => <div key={i} className="dkp-warn">{m}</div>)}
              {(x.공장 || []).map((g, i) => (
                <div key={i} className="dkp-line">
                  <span>{g.항목}</span><Tag 값={g.상태} /><em>{g.내용}</em>
                </div>
              ))}
              <DocLinks 서류={서류?.[b]} isAdmin={isAdmin} />
              {r.세부품명 && (
                <div className="dkp-line">
                  <span>서류 뽑기</span>
                  <em>
                    {[["보유목록확인서", "보유목록 확인서"], ["작업공정도", "작업공정도"]].map(([f, 이름]) => (
                      <a key={f} href={`/documents/new?대상명=${encodeURIComponent(r.세부품명)}&법인=${encodeURIComponent(b)}&form=${encodeURIComponent(f)}`}>
                        {이름}
                      </a>
                    ))}
                  </em>
                </div>
              )}
              {(x.유형 || []).map(t => (
                <div key={t.이름} className="dkp-type">
                  <h5>{t.이름 === "기본" ? "설비" : t.이름} <Tag 값={t.판정} />
                    {x.가장나은유형 === t.이름 && <small>판정 기준</small>}</h5>
                  {t.설비.map((n, i) => (
                    <div key={i} className="dkp-line">
                      <span title={n.필요}>{n.필요}</span><Tag 값={n.상태} />
                      <em>
                        {n.설비.map(s => (
                          <a key={s.id} onClick={() => onOpenEquipment(s.id)} title={s.비고 || ""}>
                            {s.대상명}{s.모델 ? ` ${s.모델}` : ""}
                          </a>
                        ))}
                        {n.메모.length > 0 && <i>{n.메모.join(", ")}</i>}
                      </em>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* 전체 품목 분석 — 고시 품목 전부를 한 법인 기준으로 판정해 막힌 이유(업종코드·면적·인원·인증·생산설비·검사설비)로 나눈다.
 * 위 칩은 '막힌 이유 조합'이라 누르면 그 조합만 남는다 (예: '생산설비' = 생산설비만 사면 되는 품목).
 * 줄을 체크해 '선택한 품목 진단' 을 누르면 위 진단 칸으로 넘어가 자세한 근거를 본다. */
function AllPanel({ onDiagnose }) {
  const [법인, set법인] = useState("파주");
  const [d, setD] = useState(null);
  const [err, setErr] = useState(null);
  const [조합, set조합] = useState(null);   // null = 전부
  const [찾기, set찾기] = useState("");
  const [보유숨김, set보유숨김] = useState(true);
  const [고른, set고른] = useState(() => new Set());

  useEffect(() => {
    setD(null); setErr(null); set조합(null); set고른(new Set());
    api("/jiksaeng/precheck/all?법인=" + encodeURIComponent(법인)).then(setD).catch(e => setErr(errText(e)));
  }, [법인]);

  const 키 = (r) => Object.keys(r.막힘).join(" + ") || "막힌 것 없음";
  const 대상 = useMemo(() => (d?.rows || []).filter(r => !(보유숨김 && r.판정 === "이미 보유")), [d, 보유숨김]);
  const 조합들 = useMemo(() => {
    const m = new Map();
    대상.forEach(r => m.set(키(r), (m.get(키(r)) || 0) + 1));
    // 막힌 이유가 적은 것부터 — 위에 있을수록 해결이 쉽다
    return [...m].sort((a, b) => (a[0] === "막힌 것 없음" ? -1 : b[0] === "막힌 것 없음" ? 1 : 0)
      || a[0].split("+").length - b[0].split("+").length || b[1] - a[1]);
  }, [대상]);
  const 보이는 = useMemo(() => {
    const q = 찾기.trim();
    const 순서 = new Map(조합들.map(([k], i) => [k, i]));   // 목록도 칩과 같은 순서로 — 조합마다 머리줄이 붙는다
    return 대상.filter(r => (조합 == null || 키(r) === 조합)
      && (!q || `${r.경쟁제품번호} ${r.분류명} ${r.세부제품.join(" ")}`.includes(q)))
      .sort((a, b) => 순서.get(키(a)) - 순서.get(키(b)));
  }, [대상, 조합들, 조합, 찾기]);

  if (err) return <div className="dkj-empty">{err}</div>;
  if (!d) return <div className="dkj-empty">고시 품목 전부 판정 중… (몇 초 걸림)</div>;

  const 토글 = (id) => { const s = new Set(고른); s.has(id) ? s.delete(id) : s.add(id); set고른(s); };
  const 진단하기 = () => onDiagnose(d.rows.filter(r => 고른.has(r.item_id)).flatMap(r => r.세부제품).join(", "));
  const 인원미입력 = d.공장?.생산직 == null;

  return (
    <div className="dkp-all">
      <div className="dkp-out">
        <select className="dkp-corp-sel" value={법인} onChange={e => set법인(e.target.value)}>
          <option value="파주">파주 기준</option><option value="일산">일산 기준</option>
        </select>
        <input className="dkp-find" value={찾기} onChange={e => set찾기(e.target.value)} placeholder="품목 이름·번호 찾기" />
        <label className="dkp-chk">
          <input type="checkbox" checked={보유숨김} onChange={e => set보유숨김(e.target.checked)} /> 이미 보유한 품목 빼기
        </label>
        <button className="dk-btn accent sm" disabled={!고른.size} onClick={진단하기}>선택한 품목 진단 ({고른.size})</button>
        <a className="dk-btn ghost sm" href={"/jiksaeng/precheck/all/excel?법인=" + encodeURIComponent(법인)}>엑셀</a>
      </div>
      {인원미입력 && <div className="dkp-warn">{법인} 생산직 인원이 '공장·인력·서류'에 비어 있어 인원은 전부 '확인할 것'으로 나옵니다.</div>}

      {/* 칩 묶음: 전부 / 막힌 것 없음 / 이유 하나 / 이유 여럿 — 한 줄에 다 붙이면 '전부'와 조합이 구분이 안 됐다 */}
      <div className="dkp-combos">
        {[["", ([k]) => false],
          ["", ([k]) => k === "막힌 것 없음"],
          ["이유 하나", ([k]) => k !== "막힌 것 없음" && !k.includes("+")],
          ["이유 여럿", ([k]) => k.includes("+")]].map(([이름, 맞음], gi) => (
          <div key={gi} className="dkp-cgroup">
            {이름 && <span className="dkp-cgroup-h">{이름}</span>}
            {gi === 0 && <button className={"dk-btn sm " + (조합 == null ? "ink" : "ghost")} onClick={() => set조합(null)}>전부 {대상.length}</button>}
            {조합들.filter(맞음).map(([k, n]) => (
              <button key={k} className={"dk-btn sm " + (조합 === k ? "ink" : "ghost")} onClick={() => set조합(조합 === k ? null : k)}>
                {k} <b className="dkp-cnt">{n}</b>
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="dkp-shown">{조합 ?? "전부"} · {보이는.length}개 품목</div>

      <div className="dkp-table">
        <div className="dkp-arow head">
          <span /><span>고시 품목 · 세부품명</span><span>판정</span><span>막힌 이유</span><span>확인할 것</span>
        </div>
        {보이는.map((r, i) => (
          <React.Fragment key={r.item_id}>
          {(i === 0 || 키(보이는[i - 1]) !== 키(r)) && (
            <div className="dkp-agroup">{키(r)} <em>{조합들.find(([k]) => k === 키(r))?.[1]}</em></div>
          )}
          <label className={"dkp-arow" + (고른.has(r.item_id) ? " on" : "")}>
            <input type="checkbox" checked={고른.has(r.item_id)} onChange={() => 토글(r.item_id)} />
            <span className="dkp-name">
              <b>#{r.경쟁제품번호} {r.분류명}</b>
              <em>{r.세부제품.join(", ")}{r.보유.length ? ` · 보유: ${r.보유.join(", ")}` : ""}</em>
              {!r.규칙정리됨 && <em className="dkp-auto">자동 대조</em>}
            </span>
            <span><Tag 값={r.판정} /></span>
            <span className="dkp-why">
              {Object.entries(r.막힘).map(([g, xs]) => <div key={g}><b>{g}</b> {xs.join(", ")}</div>)}
              {!Object.keys(r.막힘).length && <i>없음</i>}
            </span>
            <span className="dkp-chk-list" title={r.확인.join("\n")}>
              {r.확인.slice(0, 2).join(" · ")}{r.확인.length > 2 ? ` 외 ${r.확인.length - 2}` : ""}
            </span>
          </label>
          </React.Fragment>
        ))}
        {!보이는.length && <div className="dkj-empty">해당 품목 없음</div>}
      </div>
      <div className="dkp-foot">
        설비는 고시 설비 이름과 등록 설비 이름을 자동으로 맞춰 본 결과라, 이름이 다르면 가진 설비도 '없음'으로 나올 수 있습니다.
        생산설비·검사설비 구분은 고시의 &lt;검사설비&gt; 표시를 기준으로 하고, 표시가 없으면 이름으로 짐작합니다.
      </div>
    </div>
  );
}

const 칸들 = [
  ["제조시설면적", "제조시설(㎡)"], ["부대시설면적", "부대시설(㎡)"], ["부지면적", "부지(㎡)"],
  ["생산직", "생산직(대표 제외)"], ["SW인력", "SW 개발인력"],
];

function FactoryPanel({ isAdmin, showToast, onSaved }) {
  const { loadError, failLoad, clearLoadError, attempt, retryLoad } = useLoadError();

  const [p, setP] = useState(null);
  const 불러오기 = () => { clearLoadError(); return api("/jiksaeng/factory").then(setP).catch(failLoad); };
  useEffect(() => { 불러오기(); }, [attempt]);
  if (loadError) return <LoadError message={loadError} onRetry={retryLoad} />;
  if (!p) return <div className="dkj-empty">불러오는 중…</div>;

  const 칸 = (b, k, v) => setP({ ...p, [b]: { ...(p[b] || {}), [k]: v } });
  const 저장 = async (b) => {
    const x = p[b] || {};
    const 수 = (k) => (x[k] === "" || x[k] == null ? null : Number(x[k]));
    const 코드 = Array.isArray(x.업종코드) ? x.업종코드 : String(x.업종코드 || "").split(/[,\s]+/).filter(Boolean);
    try {
      await api("/jiksaeng/factory/" + encodeURIComponent(b), {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          업종코드: 코드, 제조시설면적: 수("제조시설면적"), 부대시설면적: 수("부대시설면적"), 부지면적: 수("부지면적"),
          생산직: 수("생산직"), SW인력: 수("SW인력"), 보유구분: x.보유구분 || null, 근거: x.근거 || null,
        }),
      });
      showToast(b + " 공장 정보 저장");
      onSaved();
    } catch (e) { showToast(errText(e)); }
  };

  const 삭제 = async (d) => {
    if (!window.confirm(`${d.original_name} 을(를) 삭제할까요?`)) return;
    try {
      await api(`/jiksaeng/factory_files/${d.id}`, { method: "DELETE" });
      showToast("삭제됨");
      불러오기(); onSaved();
    } catch (e) { showToast(errText(e)); }
  };

  return (
    <div className="dkp-factory">
      {["파주", "일산"].map(b => {
        const x = p[b] || {};
        return (
          <div key={b} className="dkp-corp">
            <h4>{b}</h4>
            <label><span>업종코드</span>
              <input disabled={!isAdmin}
                     value={Array.isArray(x.업종코드) ? x.업종코드.join(", ") : (x.업종코드 || "")}
                     onChange={e => 칸(b, "업종코드", e.target.value)} /></label>
            {칸들.map(([k, 이름]) => (
              <label key={k}><span>{이름}</span>
                <input type="number" disabled={!isAdmin} value={x[k] ?? ""}
                       placeholder={k === "생산직" || k === "SW인력" ? "입력 전" : ""}
                       onChange={e => 칸(b, k, e.target.value)} /></label>
            ))}
            <label><span>보유구분</span>
              <input disabled={!isAdmin} value={x.보유구분 || ""} onChange={e => 칸(b, "보유구분", e.target.value)} /></label>
            <label><span>메모</span>
              <input disabled={!isAdmin} value={x.근거 || ""} onChange={e => 칸(b, "근거", e.target.value)} /></label>
            {isAdmin && <button className="dk-btn ink sm" onClick={() => 저장(b)}>저장</button>}

            <h5 className="dkp-docs-h">근거 서류</h5>
            <DocLinks 서류={x.서류} isAdmin={isAdmin} onDelete={isAdmin ? 삭제 : null} />
            {isAdmin && <Uploader 법인={b} showToast={showToast} onDone={() => { 불러오기(); onSaved(); }} />}
          </div>
        );
      })}
    </div>
  );
}

function Uploader({ 법인, showToast, onDone }) {
  const [구분, set구분] = useState("공장등록");
  const [기준일, set기준일] = useState("");
  const 올리기 = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    fd.append("구분", 구분);
    if (기준일) fd.append("기준일", 기준일);
    try {
      await api(`/jiksaeng/factory/${encodeURIComponent(법인)}/files`, { method: "POST", body: fd });
      showToast("올렸습니다");
      onDone();
    } catch (err) { showToast(errText(err)); }
  };
  return (
    <div className="dkp-up">
      <select value={구분} onChange={e => set구분(e.target.value)}>
        {서류구분.map(g => <option key={g}>{g}</option>)}
      </select>
      <input type="date" title="기준일 (발급일·기준일)" value={기준일} onChange={e => set기준일(e.target.value)} />
      <label className="dk-btn ghost sm">
        파일 올리기
        <input type="file" accept="application/pdf,image/*" hidden onChange={올리기} />
      </label>
    </div>
  );
}

/* ── 보고서(인쇄 전용) ─ 화면에서는 안 보인다. print.css 의 body.printing-precheck ── */
function Report({ data, 상세포함, userName }) {
  const 오늘 = new Date().toLocaleDateString("sv-SE");
  // 세부품명 셋이 한 고시 품목을 공유하면(지주·신호등주·종합폴) 근거는 한 번만 싣는다
  const 묶음 = useMemo(() => {
    const m = new Map();
    data.rows.filter(r => r.item_id != null).forEach(r => {
      const k = `${r.경쟁제품번호}|${r.분류명}`;
      if (!m.has(k)) m.set(k, { r, 세부: [] });
      m.get(k).세부.push(r.세부품명);
    });
    return [...m.values()];
  }, [data]);

  return (
    <div className="dkp-report">
      <h1>신규 직접생산확인 사전진단</h1>
      <div className="rp-meta">
        출력일 {오늘}{userName ? ` · 출력자 ${userName}` : ""} · 대상 법인 {data.법인들.join("·")} · 근거 고시 중소벤처기업부 제2025-116호
        · 후보 검토 자료이며 신청 전 고시 원문 확인 필요
      </div>

      <h2>판정 요약</h2>
      <table className="rp-t">
        <thead><tr><th style={{ width: "25%" }}>세부품명</th>{data.법인들.map(b => <th key={b}>{b}</th>)}</tr></thead>
        <tbody>
          {data.rows.map((r, i) => (
            <tr key={i}>
              <td><b>{r.세부품명 || r.입력}</b>
                <div className="rp-sub">{r.세부품명번호 || ""}{r.경쟁제품번호 ? ` · #${r.경쟁제품번호} ${r.분류명}` : ""}
                  {r.원문쪽?.고시쪽 ? ` · p.${r.원문쪽.고시쪽}` : ""}
                  {r.item_id != null && !r.규칙정리됨 ? " · 자동 대조" : ""}</div></td>
              {data.법인들.map(b => (
                <td key={b}><Tag 값={r.결과[b].판정} />
                  <div className="rp-why">{(r.결과[b].이유 || []).join(" / ")}</div></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <h2>남은 조치</h2>
      <table className="rp-t">
        <thead><tr><th style={{ width: "7%" }}>법인</th><th style={{ width: "12%" }}>구분</th>
          <th>항목</th><th style={{ width: "24%" }}>보유 설비 · 메모</th><th style={{ width: "26%" }}>해당 품목</th></tr></thead>
        <tbody>
          {data.법인들.flatMap(b => [["공장", "공장 요건 미달"], ["없음", "없는 설비"], ["확인", "확인 필요"]].flatMap(([칸, 이름]) =>
            (data.조치?.[b]?.[칸] || []).map((x, i) => (
              <tr key={`${b}${칸}${i}`}>
                <td>{b}</td><td>{이름}</td><td>{x.항목}</td>
                <td>{[x.설비, x.메모].filter(Boolean).join(" — ")}</td>
                <td>{x.품목.join(", ")}</td>
              </tr>
            ))))}
        </tbody>
      </table>

      {상세포함 && 묶음.map(({ r, 세부 }) => (
        <section key={r.item_id} className="rp-item">
          <h2>#{r.경쟁제품번호} {r.분류명} <small>{세부.join(", ")}</small></h2>
          <div className="rp-sub">
            {r.원문쪽?.고시쪽 ? `고시 p.${r.원문쪽.고시쪽}` : ""}
            {r.고시?.임차 ? ` · 설비 임차 ${r.고시.임차}` : ""}
            {r.고시?.필수공정 ? ` · 필수공정 ${r.고시.필수공정}` : ""}
          </div>
          <div className="rp-cols" style={{ gridTemplateColumns: `repeat(${data.법인들.length}, 1fr)` }}>
            {data.법인들.map(b => {
              const v = r.결과[b];
              return (
                <div key={b}>
                  <h3>{b} <Tag 값={v.판정} /></h3>
                  <table className="rp-t sm">
                    <tbody>
                      {(v.공장 || []).map((g, i) => (
                        <tr key={i}><td>{g.항목}</td><td><Tag 값={g.상태} /></td><td>{g.내용}</td></tr>
                      ))}
                      {(v.유형 || []).map(t => (
                        <React.Fragment key={t.이름}>
                          <tr className="rp-tt"><td colSpan={3}>{t.이름 === "기본" ? "설비" : t.이름}
                            {v.가장나은유형 === t.이름 ? " (판정 기준)" : ""}</td></tr>
                          {t.설비.map((n, i) => (
                            <tr key={i}><td>{n.필요}</td><td><Tag 값={n.상태} /></td>
                              <td>{n.설비.map(s => `${s.관리번호 || ""} ${s.모델 || s.대상명}`.trim()).join(", ")}
                                {n.메모.length ? ` (${n.메모.join(", ")})` : ""}</td></tr>
                          ))}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <h2>자료 기준</h2>
      <table className="rp-t">
        <thead><tr><th style={{ width: "7%" }}>법인</th><th style={{ width: "12%" }}>구분</th><th>서류</th><th style={{ width: "13%" }}>기준일</th></tr></thead>
        <tbody>
          {data.법인들.flatMap(b => (data.서류?.[b] || []).map(d => (
            <tr key={d.id}><td>{b}</td><td>{d.구분}</td><td>{d.original_name}</td><td>{d.기준일 || "-"}</td></tr>
          )))}
        </tbody>
      </table>
    </div>
  );
}
