/* 데스크톱 갱신 가이드 — 시안 "Equipment Desktop" 의 RENEWAL.
 *
 * 갱신철에 실제로 하는 일은 하나다. **접수 파일철에 들어갈 서류를 다 모았는가.**
 * 예전 화면은 그 앞에 잔여일 필터, 증명서/품목 토글, 커버리지 요약이 겹겹이
 * 있어서 정작 '뭐가 아직 없는지'가 잘 안 보였다.
 *
 * 시안은 서류만 남긴다.
 *   위    — 법인 토글 · `준비됨 n/총` · [서류 ZIP 일괄 생성]
 *   아래  — 카드 격자. 카드 하나가 파일철 한 묶음(공통 서류 / 품목별 서류).
 *           줄마다 상태 알약을 누르면 순환한다: 없음 → 준비중 → 완료 → 해당없음.
 *
 * 근거·산출물
 * ------------
 * 줄에 `연동: form:*` 이 붙어 있으면 그 서류는 우리가 DB 로 만들어 낼 수 있다
 * (보유목록확인서 · 작업공정도). 그 줄에만 [생성] 이 붙고, 누르면 그 품목의
 * hwpx 를 채워 ZIP 으로 내려준다. 나머지는 사람이 발급받아 오는 서류라 상태만
 * 표시한다.
 */
import { LoadError, useLoadError } from "../ui/load-error.jsx";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { api, loadFail } from "../lib/api.js";
import { fmtRemain } from "../lib/format.js";
import { 법인목록 } from "../lib/consts.js";
import { 다음물결, 일자 } from "../lib/wave.js";
import { DocEditModal, DocPreviewModal } from "../pages/document.jsx";

/* 상태는 네 가지. '해당없음'은 분모에서 빠진다 — 안 내도 되는 서류를
   못 낸 것처럼 세면 진행률이 영영 100% 가 안 된다 */
const 순환 = { "없음": "준비중", "준비중": "완료", "완료": "해당없음", "해당없음": "없음" };
const 상태클래스 = { "없음": "none", "준비중": "wip", "완료": "done", "해당없음": "na" };

/* 서류 미리보기 — 서버가 한글로 PDF 를 그려 주면 브라우저 PDF 보기로 띄운다.
   그려 둔 게 있으면 바로, 없으면 몇 초(한글 첫 기동은 20초쯤) */
export function DocViewModal({ view, onClose }) {
  const [다됨, set다됨] = useState(false);
  useEffect(() => {
    const k = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  const src = `/documents/view?equipment_id=${view.id}&form=${encodeURIComponent(view.form)}`;
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal dv-modal" onClick={e => e.stopPropagation()}>
        <div className="dv-head">
          <b>{view.title}</b>
          <div className="dk-spacer" />
          <a className="dkr-gen" href={src} target="_blank" rel="noreferrer">새 탭</a>
          <button className="dkr-gen" onClick={onClose}>닫기</button>
        </div>
        <div className="dv-body">
          {!다됨 && <div className="dv-wait">한글로 그리는 중… (처음엔 20초쯤)</div>}
          <iframe src={src} title={view.title} onLoad={() => set다됨(true)} />
        </div>
      </div>
    </div>
  );
}

/* ─── 처음 보는 사람용 안내 (2026-11-25) ──────────────────────────
   체크리스트만으로는 '언제·무엇부터·어디서' 를 알 수 없었다. 갱신 때 실제로 한 순서와 함정을
   여기 적는다. 규칙이 바뀌면(고시·SMPP 안내) 이 글을 고친다. */
function RenewalGuide({ 법인, 목록, 정본, onGo }) {
  const [펼침, set펼침] = useState(() => localStorage.getItem("설비_갱신안내") !== "접음");
  useEffect(() => { localStorage.setItem("설비_갱신안내", 펼침 ? "펼침" : "접음"); }, [펼침]);
  const w = 다음물결(목록);
  const 날들 = w ? [...new Set(w.묶음.map(j => j.만료일.slice(0, 10)))] : [];
  const 재교정 = w ? w.묶음.reduce((a, j) => a + (j.summary?.지금재교정 || 0) + (j.summary?.교정임박 || 0), 0) : 0;
  const 미보유 = w ? w.묶음.reduce((a, j) => a + (j.summary?.미보유 || 0), 0) : 0;
  const 지금 = !w ? null
    : w.시작까지 > 28 ? { 색: "", 글: `신청 시작까지 ${w.시작까지}일. 4주 전(${일자(w.준비)})부터 2단계 준비를 시작하십시오.` }
    : w.시작까지 > 0 ? { 색: "st-임박", 글: `신청 시작까지 ${w.시작까지}일. 지금 2단계(교정·계약 확인)를 하고 있어야 합니다.` }
    : { 색: "st-만료", 글: `지금이 신청 기간입니다. 마감까지 ${w.마감까지}일 — ${일자(w.마감)}까지 SMPP 에서 '신청완료' 를 누르십시오.` };
  const 복사 = t => navigator.clipboard?.writeText(t);

  return (
    <div className="dkr-guide">
      <div className="dkr-next">
        {w ? <>
          <div className="dkr-next-t">
            {법인} 다음 갱신 — 만료 {날들.join(", ")} · {w.묶음.length}품목
            <em>{w.묶음.map(j => j.대상명).join(", ")}</em>
          </div>
          <div className="dkr-next-w">
            신청 기간 <b className="mono">{일자(w.시작)} ~ {일자(w.마감)}</b>
            {날들.length > 1 && <span className="dim"> · 이 기간에 한 번에 내면 모든 품목이 손해 없이 2년, 기본료도 한 번</span>}
          </div>
          {지금 && <div className={"dkr-next-now " + 지금.색}>{지금.글}</div>}
        </> : <div className="dkr-next-t">{법인} 직접생산확인 중 앞으로 만료될 것이 없습니다</div>}
        <button className="dk-btn ghost sm" onClick={() => set펼침(!펼침)}>{펼침 ? "순서 접기" : "갱신 순서 보기"}</button>
      </div>

      {펼침 && (
        <ol className="dkr-steps">
          <li><b>신청 시기를 정합니다</b>
            <p>만료일 <u>30일 전부터 전날까지</u> 신청하면 새 유효기간이 만료일 다음 날부터 2년입니다. 더 일찍 내면 승인일부터 2년이라 남은 기간을 잃습니다.</p>
            <p>수수료는 세부품명이 아니라 <u>경쟁제품 단위</u>이고 기본료는 신청 한 건마다 붙습니다. 같은 시기 품목은 한 번에 묶어 신청합니다.
              (따로 낸 품목은 기본료를 다시 냄)</p>
          </li>
          <li><b>신청 4주 전 — 시간이 걸리는 것부터 확인합니다</b>
            <p>검사설비 교정: 이번 품목들의 필요설비 중 재교정 <b className="st-임박">{재교정}</b>건 · 미보유 <b className="st-만료">{미보유}</b>건
              (품목별 합계라 같은 설비가 겹쳐 셀 수 있음).{" "}
              {onGo && <button className="dkr-gen" onClick={() => onGo("recal")}>재교정 차트</button>}{" "}
              {onGo && <button className="dkr-gen" onClick={() => onGo("jiksaeng")}>직접생산 현황</button>}</p>
            <p>임대차 계약 기간이 신청일을 포함하는지(공장을 빌려 쓰면 연장계약서까지),
              없는 검사설비는 설비사용계약(예: 외부 시험기관의 무향실), 원부자재 매입 세금계산서가 법인 명의로 최근 1년분 있는지.</p>
            <p>smpp.go.kr 에서 기업·생산공장 정보를 최신으로 고칩니다.</p>
          </li>
          <li><b>공통 서류를 발급합니다</b> — 아래 '공통 서류' 카드
            <p>사업자등록증명·공장등록증명서는 신청일 기준 3개월 안의 발급분. <u>4대보험 가입자명부는 SMPP 신청서를 쓰기 시작한 날 이후 발급분만</u> 인정되므로 맨 마지막에 뗍니다.</p>
          </li>
          <li><b>품목별 서류를 만듭니다</b> — 아래 품목 카드
            <p>보유목록확인서·작업공정도는 [생성] 으로 만들어 인쇄·날인합니다. 교정성적서는 필요설비 전부 최신본으로.
              품목별 필수 서류의 최종 기준은 SMPP 신청 화면의 '기준 보기' 이고, 카드 아래 '근거 #번호' 가 고시 원문입니다.</p>
          </li>
          <li><b>SMPP 에서 신청합니다</b>
            <p>직접생산 → 직접생산증명서 신청 → 일반 신청. 공장 선택·임차 여부·담당자(휴대폰 인증) → 품목 선택·실태조사기관 지정 → 예상 수수료 확인
              → 서류 5개 탭(생산공장·생산설비·생산인력·생산공정·기타) 전부 올림. 첫 품목을 마치면 '서류복사하기' 로 공통 서류를 나머지 품목에 복사합니다.</p>
            <p><u>'신청완료' 를 눌러야 접수됩니다.</u> 임시저장은 14일만 보관됩니다.</p>
          </li>
          <li><b>보완 요청과 실태조사에 대응합니다</b>
            <p>진행 상황은 카카오 알림톡으로 옵니다. 보완 요청이 자주 오는 것: 전기사용량(월별 상세), 조직도, SW 인력 경력증명.
              하드웨어 품목은 현장 실태조사가 있고 서비스·SW 품목은 서류심사만 합니다. 실태조사 전에 직접생산 현황의 [실사 준비 엑셀] 로 설비 실물을 맞춰 봅니다.</p>
          </li>
          <li><b>발급되면 정리합니다</b>
            <p>① 증명서 PDF 를 정본 폴더 <code>01_직접생산확인증명서\{법인 === "파주" ? "ULMP" : "ULMI"}\제품군</code> 에 <u>세부품명을 모두 넣은 이름</u>으로 저장
              (예: 직접생산확인증명서(전력증폭기, 프리앰프)_….pdf — 이름에 세부품명이 없으면 이 앱이 못 찾습니다)
              → ② 서류 모음에서 '목록 갱신' → ③ 직접생산 현황에서 품목을 골라 '정보 고치기' 로 발급일·만료일 수정
              → ④ 이번에 낸 서류 묶음은 <code>02_제출서류(갱신·신규)\YYYY-MM_법인_갱신</code> 폴더로.</p>
          </li>
          {정본 && (
            <li className="dkr-steps-path"><b>자료 위치</b>
              <p><code>{정본}</code> <button className="dkr-gen" onClick={() => 복사(정본)}>경로 복사</button>
                <br />지난번 실제로 낸 서류: <code>02_제출서류(갱신·신규)</code> 안 회차별 폴더 (<code>YYYY-MM_법인_갱신</code>), 그 전 회차는 <code>09_과거자료</code>.
                폴더 구성은 그 폴더의 <code>00_폴더안내.txt</code>.</p>
            </li>
          )}
        </ol>
      )}
    </div>
  );
}

export function DeskRenewal({ jikList, onOpenDoc, onGo, showToast, isAdmin }) {
  const [법인, set법인] = useState(() => localStorage.getItem("설비_jik법인") || "일산");
  useEffect(() => { localStorage.setItem("설비_jik법인", 법인); }, [법인]);

  const { loadError, failLoad, clearLoadError, attempt, retryLoad } = useLoadError();
  const [docs, setDocs] = useState(null);
  const [forms, setForms] = useState([]);
  const [바쁨, set바쁨] = useState("");      // 생성 중인 버튼 키
  const [보기, set보기] = useState(null);    // 미리보기 모달 {id, form, title}
  // 서류 항목 추가·이름 고치기·삭제와 작업공정 단계 편집 — 화면 부품은 있었는데 이 화면에서 여는 길이 없었다 (2026-11-16)
  const [편집, set편집] = useState(null);    // {doc} = 고치기, {scope} = 새 항목
  const [공정, set공정] = useState(null);    // 작업공정 단계를 고칠 직접생산확인 행
  const load = useCallback(() => {
    clearLoadError();
    api("/submission_docs").then(setDocs).catch(failLoad);
  }, [showToast, attempt]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { api("/documents/forms").then(d => setForms(d.forms || [])).catch(loadFail("서류 양식 목록")); }, []);

  const 직생이름 = useMemo(
    () => Object.fromEntries(jikList.map(j => [j.id, j])), [jikList]);

  // 카드 한 장 = 파일철 한 묶음. 공통 서류가 맨 앞, 그다음 품목별(급한 순)
  const 카드들 = useMemo(() => {
    const rows = (docs?.items || []).filter(d => d.법인 === 법인);
    const 공통 = rows.filter(d => !d.직생_id);
    const 묶음 = new Map();
    rows.filter(d => d.직생_id).forEach(d => {
      if (!묶음.has(d.직생_id)) 묶음.set(d.직생_id, []);
      묶음.get(d.직생_id).push(d);
    });
    const out = [];
    if (공통.length) out.push({ key: "공통", title: `${법인} 공통 서류`, sub: "품목과 무관하게 한 번만", rows: 공통, jik: null });
    [...묶음.entries()]
      .sort((a, b) => (직생이름[a[0]]?.잔여일 ?? 9e9) - (직생이름[b[0]]?.잔여일 ?? 9e9))
      .forEach(([id, rs]) => {
        const j = 직생이름[id];
        out.push({
          key: "j" + id, jik: j || null,
          title: j ? j.대상명 : `직접생산 #${id}`,
          sub: j ? `${j.제품군 || ""} · ${fmtRemain(j.잔여일)}`.replace(/^ · /, "") : "",
          rows: rs,
        });
      });
    return out;
  }, [docs, 법인, 직생이름]);

  const 전체 = 카드들.flatMap(c => c.rows);
  const 셀것 = 전체.filter(r => r.상태 !== "해당없음");
  const 완료 = 전체.filter(r => r.상태 === "완료").length;

  const 상태바꾸기 = async (row) => {
    const 다음 = 순환[row.상태] || "준비중";
    // 먼저 화면을 바꾸고 서버에 보낸다 — 알약 하나 누르는 데 왕복을 기다리면 굼뜨다
    setDocs(d => ({ ...d, items: d.items.map(x => x.id === row.id ? { ...x, 상태: 다음 } : x) }));
    try {
      await api(`/submission_docs/${row.id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 상태: 다음 }),
      });
    } catch (e) { showToast("저장 실패: " + e.message); load(); }
  };

  const 항목삭제 = async (row) => {
    if (!confirm(`"${row.서류명}" 항목을 체크리스트에서 지울까요?`)) return;
    try { await api(`/submission_docs/${row.id}`, { method: "DELETE" }); load(); }
    catch (e) { showToast("삭제 실패: " + e.message); }
  };

  const zip다운 = async (ids, forms키, 이름) => {
    if (!ids.length) { showToast("생성할 품목이 없습니다"); return; }
    set바쁨(이름);
    try {
      const blob = await api("/documents/bulk", {
        as: "blob",
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ equipment_ids: ids, forms: forms키 }),
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `직접생산제출서류_${법인}_${new Date().toISOString().slice(0, 10)}.zip`;
      document.body.appendChild(a); a.click(); a.remove();
      URL.revokeObjectURL(url);
      showToast("ZIP 생성 완료");
    } catch (e) { showToast("생성 실패: " + e.message); }
    finally { set바쁨(""); }
  };

  // 정본 폴더 경로는 '서류 위치 관리' 의 링크 줄에서 — 폴더를 옮기면 화면에서 고치면 됨
  const [정본, set정본] = useState("");
  useEffect(() => {
    api("/submit-docs/rules")
      .then(r => set정본((r.link || []).find(x => x.sub === "직접생산 자료 정본(구매부서)")?.roots || ""))
      .catch(() => {});
  }, []);

  const 법인직생 = jikList.filter(j => j.법인 === 법인).map(j => j.id);
  const 모든양식 = forms.map(f => f.key);
  // 서류 미리보기 PDF 는 새벽 06:00 작업(seolbi-prerender)이 그려 둔다. 화면 열 때 그리면 한글이 낮에 수십 번 떠서 입력을 방해함 (2026-12-01)

  return (
    <div className="dk-scroll dkr">
      {보기 && <DocViewModal view={보기} onClose={() => set보기(null)} />}
      {편집 && <DocEditModal doc={편집.doc || null} scope={편집.scope || null} showToast={showToast}
                             onClose={() => set편집(null)} onSaved={() => { set편집(null); load(); }} />}
      {공정 && <DocPreviewModal jik={공정} forms={forms.filter(f => f.key === "작업공정도")} showToast={showToast}
                                onClose={() => set공정(null)} />}
      <div className="dkr-head">
        <div className="dkj-seg">
          {법인목록.map(c => (
            <button key={c} className={법인 === c ? "on" : ""} onClick={() => set법인(c)}>{c}</button>
          ))}
        </div>
        <div className="dkr-prog">
          서류 <b className="mono">{완료}</b> / {셀것.length} 준비됨
          <span className="dkr-hint">상태를 눌러 순환 (없음 → 준비중 → 완료 → 해당없음){isAdmin ? " · 서류 이름을 누르면 고치기" : ""}</span>
        </div>
        <div className="dk-spacer" />
        <button className="dk-btn ink" disabled={!!바쁨}
                onClick={() => zip다운(법인직생, 모든양식, "all")}>
          {바쁨 === "all" ? "생성 중…" : "서류 ZIP 일괄 생성"}
        </button>
      </div>

      <RenewalGuide 법인={법인} 목록={jikList.filter(j => j.법인 === 법인)} 정본={정본} onGo={onGo} />

      {docs && 전체.length === 0 && (
        <div className="dkr-seed">
          <b>{법인} 제출서류 체크리스트가 비어 있습니다.</b>
          <span>표준 서류 세트를 채워 넣고 시작하세요 — 항목은 뒤에서 고칠 수 있습니다.</span>
          <button className="dk-btn ink" onClick={async () => {
            try {
              const r = await api(`/submission_docs/seed?법인=${encodeURIComponent(법인)}`, { method: "POST" });
              showToast(`표준 서류 세트 ${r.added}건 생성`);
              load();
            } catch (e) { showToast("실패: " + e.message); }
          }}>표준 서류 세트 채우기</button>
        </div>
      )}
      {loadError ? <LoadError message={loadError} onRetry={retryLoad} /> : !docs && <div className="dkj-empty">불러오는 중…</div>}

      <div className="dkr-grid">
        {카드들.map(card => {
          const 셀것c = card.rows.filter(r => r.상태 !== "해당없음");
          const 완료c = card.rows.filter(r => r.상태 === "완료").length;
          const 품목양식 = card.jik ? card.rows.filter(r => (r.연동 || "").startsWith("form:")) : [];
          return (
            <div className="dkr-card" key={card.key}>
              <div className="dkr-card-h">
                <div className="dkr-card-t">
                  {card.title}
                  {card.sub && <em>{card.sub}</em>}
                </div>
                <span className="mono dim">{완료c}/{셀것c.length}</span>
                {isAdmin && (
                  <button className="dkr-gen" title="이 묶음에 서류 항목 더하기"
                          onClick={() => set편집({ scope: { 법인, 직생_id: card.jik ? card.jik.id : null } })}>+ 서류</button>
                )}
              </div>
              {card.rows.map(r => {
                const 양식 = (r.연동 || "").startsWith("form:") ? r.연동.slice(5) : null;
                return (
                  <div className="dkr-row" key={r.id}>
                    <button className={"dkr-st " + 상태클래스[r.상태]}
                            onClick={() => 상태바꾸기(r)}>{r.상태}</button>
                    <span className="dkr-nm" title={(r.비고 || r.서류명) + (isAdmin ? " (누르면 이름·비고 고치기)" : "")}
                          style={isAdmin ? { cursor: "pointer" } : undefined}
                          onClick={isAdmin ? () => set편집({ doc: r }) : undefined}>
                      {r.서류명}
                      {r.비고 && <em>{r.비고}</em>}{/* 발급처·기한 메모 — 마우스를 올려야만 보이면 처음 보는 사람은 모른다 */}
                    </span>
                    {양식 === "작업공정도" && card.jik && isAdmin && (
                      <button className="dkr-gen" title="서류에 들어가는 공정 단계 고치기"
                              onClick={() => set공정(card.jik)}>공정</button>
                    )}
                    {양식 && card.jik && (
                      <button className="dkr-gen"
                              onClick={() => set보기({ id: card.jik.id, form: 양식, title: `${card.title} — ${r.서류명}` })}>보기</button>
                    )}
                    {양식 && card.jik && (
                      <button className="dkr-gen" disabled={바쁨 === `${card.key}:${양식}`}
                              onClick={() => zip다운([card.jik.id], [양식], `${card.key}:${양식}`)}>
                        {바쁨 === `${card.key}:${양식}` ? "…" : "생성"}
                      </button>
                    )}
                    {isAdmin && <button className="dkr-gen" title="항목 지우기" onClick={() => 항목삭제(r)}>×</button>}
                  </div>
                );
              })}
              {card.jik && (
                <div className="dkr-card-f">
                  {(card.jik.matched_items || []).map(m => (
                    <button key={m.id} className="dkr-src" onClick={() => onOpenDoc(m.id)}
                            title="고시 근거 · 원본 hwpx 내려받기">
                      근거 #{m.경쟁제품번호}
                    </button>
                  ))}
                  {품목양식.length > 0 && (
                    <button className="dkr-zip" disabled={바쁨 === card.key}
                            onClick={() => zip다운([card.jik.id],
                              품목양식.map(r => r.연동.slice(5)), card.key)}>
                      {바쁨 === card.key ? "생성 중…" : "이 품목 서류 ZIP"}
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
