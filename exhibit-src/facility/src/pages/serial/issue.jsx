// KC 시리얼 · 발급 — 번호대 발급·블록 목록·사용보고  (pages/serial.jsx 60~486행에서 그대로 옮김, 2026-10-04)
import { LoadError, useLoadError } from "../../ui/load-error.jsx";
import React, { useCallback, useEffect, useState } from "react";
import { API_BASE, api, errText, loadFail } from "../../lib/api.js";
import { mm, monthsAhead, thisMonth } from "../../lib/format.js";
import { BlockProject, BlockTrace, ProjectSelect } from "./block.jsx";

// ─── 발급 ──────────────────────────────────────────────────
export function SerialIssue({ showToast, isAdmin, onChanged }) {
  const { loadError, failLoad, clearLoadError, attempt, retryLoad } = useLoadError();
  const [data, setData] = useState(null);
  const [blocks, setBlocks] = useState(null);
  const [printer, setPrinter] = useState(null);
  const [printing, setPrinting] = useState(false);
  const [lid, setLid] = useState("");
  const [qty, setQty] = useState(10);
  const [issuer, setIssuer] = useState("");
  const [note, setNote] = useState("");
  const [pcode, setPcode] = useState("");        // 회계 프로그램의 프로젝트 코드
  const [prj, setPrj] = useState(null);          // { items, 명의별 } 또는 { error }
  const [busy, setBusy] = useState(false);
  const [last, setLast] = useState(null);
  const [mfg, setMfg] = useState(thisMonth());   // 라벨에 찍힐 제조년월
  const [연블록, set연블록] = useState(null);     // 인계 내역을 펼쳐 둔 블록
  const [거르기, set거르기] = useState({ q: "", 명의: "", 제품군: "", 인계: "" });

  const load = useCallback(() => {
    clearLoadError();
    api("/serials/labels?발급가능=1").then(setData).catch(failLoad);
    api("/serials/blocks?limit=200").then(d => setBlocks(d.items)).catch(loadFail("발급 블록 목록"));
    api("/serials/projects").then(setPrj).catch(e => setPrj({ error: errText(e), items: [], 명의별: {} }));
  }, [attempt]);
  useEffect(() => { load(); }, [load]);

  // 라벨을 고르면 그 명의의 발주처가 맞는 프로젝트가 하나뿐일 때만 미리 골라 둔다.
  // 둘 이상이면(A사: 사업 A / 사업 B) 짐작하지 않고 사람이 고르게 둔다
  useEffect(() => {
    const lb = data?.items.find(x => String(x.id) === String(lid));
    const 맞는것 = (lb && prj?.명의별?.[lb.명의코드]) || [];
    setPcode(맞는것.length === 1 ? 맞는것[0] : "");
  }, [lid, prj, data]);

  const loadPrinter = useCallback(() => {
    setPrinter(null);
    api("/serials/printer/status?width_mm=70&height_mm=40")
      .then(setPrinter)
      .catch(e => setPrinter({ error: errText(e) }));
  }, []);
  useEffect(() => { loadPrinter(); }, [loadPrinter]);

  const openImage = (path) => {
    window.open(API_BASE + path + (path.includes("?") ? "&" : "?") + "t=" + Date.now(), "_blank");
  };
  // 미리보기도 인쇄와 같은 제조년월으로 그려야 확인이 의미가 있다
  const blockPreview = (id) => openImage(`/serials/blocks/${id}/preview${mfg ? `?mfg=${mfg}` : ""}`);

  const printTest = async () => {
    if (!window.confirm(
      "현재 장착된 70×40mm 라벨에 한글 시험 문구 1장을 출력합니다.\n\n" +
      "프린터가 초록불인지 확인했나요?")) return;
    setPrinting(true);
    try {
      const result = await api("/serials/printer/test-print", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ width_mm: 70, height_mm: 40 }),
      });
      showToast(`${result.printer}로 한글 시험 라벨 1장을 보냈습니다`);
      loadPrinter();
    } catch (e) { showToast(errText(e)); } finally { setPrinting(false); }
  };

  // 발급 이력에서 눈으로 찾기 — 명의·제품군이 섞여 있어 그냥 보면 안 찾아진다.
  // 블록은 많아야 수백이라 서버에 다시 묻지 않고 화면에서 거른다.
  const 맞나 = (b) => {
    const t = 거르기.q.trim().toLowerCase();
    if (거르기.명의 && b.명의코드 !== 거르기.명의) return false;
    if (거르기.제품군 && b.제품군 !== 거르기.제품군) return false;
    if (거르기.인계 === "사내" && b.인계처) return false;
    if (거르기.인계 === "인계" && !b.인계처) return false;
    if (거르기.인계 === "밀림" && !b.보고밀림) return false;
    if (거르기.인계 === "사업없음" && b.프로젝트코드) return false;
    if (!t) return true;
    return [b.범위, b.명의, b.명의코드, b.모델명, b.품명, b.인증번호,
            b.인계처, b.현장, b.발주참조, b.비고, b.발급자, b.프로젝트코드, b.프로젝트명]
      .some(v => (v || "").toLowerCase().includes(t));
  };
  const 보일블록 = (blocks || []).filter(맞나);

  const printBlock = async (block) => {
    const count = block.개체수 || 0;
    const 발급월 = (block.created_at || "").slice(0, 7);
    // 예전 블록을 다시 뽑는데 제조년월이 발급월과 다르면 한 번 더 짚어준다
    const 다름 = 발급월 && mfg && 발급월 !== mfg
      ? `\n\n※ 이 블록은 ${발급월} 에 발급됐는데 제조년월은 ${mfg} 로 찍힙니다.` : "";
    const 미래 = mfg && mfg > thisMonth()
      ? `\n\n※ 제조년월 ${mfg} 은 앞으로 올 달입니다 — 미리 뽑는 게 맞는지 확인하세요.` : "";
    // 드라이버 기본값 인쇄가 이 라벨과 다르면 갭을 놓쳐 반씩 갈려 나온다 (2026-09-29)
    const 기본 = printer?.기본값용지;
    const 용지 = 기본 && Math.abs(기본.길이mm - block.세로mm) > 0.5
      ? `\n\n※ 프린터 기본값이 ${기본.폭mm}×${기본.길이mm}mm 라서 `
        + `이번에 ${block.가로mm}×${block.세로mm}mm 로 맞춰서 보냅니다.\n`
        + `라벨을 그 규격으로 갈아 끼웠는지 확인하세요.` : "";
    // 비고와 라벨이 어긋난 블록은 따로 한 번 더 세운다. 비고는 인쇄에 안 들어가는데
    // 발급 이력에서는 비고가 먼저 눈에 들어와서, '제품 A 제어부' 라고 적힌 블록으로 제품 B
    // 라벨을 뽑을 수 있다 (A사 블록 #14, 2026-10-01 확인)
    if (block.경고 && !window.confirm(
      `!! 이 블록은 비고와 라벨이 다릅니다\n\n${block.경고}\n\n` +
      `그래도 인쇄할까요? 잘못 찍힌 KC 라벨은 번호를 재사용할 수 없습니다.`)) return;
    if (!window.confirm(
      `${block.범위}\n${block.명의}\n` +
      // 실제로 라벨에 찍히는 세 줄 — 비고가 아니라 이것이 인쇄된다
      `품명 ${block.품명 || "(없음)"}\n모델명 ${block.모델명}\n등록번호 ${block.인증번호 || "(없음)"}\n\n` +
      `${block.가로mm}×${block.세로mm}mm 라벨이 장착됐는지 확인하세요.\n` +
      `제조년월 ${mfg} 로 ${count}장을 라벨 프린터로 직접 인쇄합니다. 계속할까요?${다름}${미래}${용지}`)) return;
    setPrinting(true);
    const 보내기 = (시리얼없이, 매수) => api(`/serials/blocks/${block.id}/print`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 제조년월: mfg || undefined, allow_static: 시리얼없이,
                             수량: 매수 || undefined, 비고불일치_확인: !!block.경고 }),
    });
    try {
      let result;
      try {
        result = await 보내기(false);
      } catch (e) {
        // 서식에 시리얼 자리가 없으면 서버가 멈춘다 — 같은 라벨이 N장 반복되기 때문.
        // 알고 뽑는 경우(시리얼 없는 서식을 일부러 쓰는 경우)를 위해 한 번 더 묻고 넘긴다.
        if (!/자리표시자/.test(errText(e))) throw e;
        // 시리얼이 안 박히면 몇 장을 뽑든 내용이 같다. 블록 수량에 묶일 이유가 없어
        // 장수를 직접 받는다 — 예비분을 더 뽑거나 몇 장만 시험할 때 쓴다.
        const 답 = window.prompt(
          `이 서식에는 시리얼 자리({serial} 또는 "S/N :" 줄)가 없습니다.\n` +
          `뽑으면 전부 같은 내용으로 나오고, 라벨만 봐서는 어느 번호인지 알 수 없습니다.\n` +
          `서식에 S/N 줄을 넣는 게 원칙입니다.\n\n` +
          `그래도 뽑으려면 장수를 적으세요 (1~200). 취소하려면 취소를 누르세요.`,
          String(count));
        if (답 === null) return;
        const 매수 = parseInt(답, 10);
        if (!(매수 >= 1 && 매수 <= 200)) { showToast("장수는 1~200 사이로 적으세요"); return; }
        result = await 보내기(true, 매수);
      }
      showToast(`${result.printer}로 ${result.pages}장을 보냈습니다 · `
                + `급지 ${result.feed_mm}mm` + (result.y_shift_mm ? ` · 세로보정 ${result.y_shift_mm}mm` : "") + ` · 제조년월 ${result.제조년월}`
                + (result.정렬용_빈장 ? " · 앞에 정렬용 빈 라벨 1장" : "")
                + (result.serial_bound === false ? " · 시리얼 없이 인쇄" : "")
                + (result.기본값맞춤 ? " · 프린터 용지 설정을 맞춤" : ""));
      loadPrinter();
    } catch (e) { showToast(errText(e)); } finally { setPrinting(false); }
  };

  const issue = async () => {
    if (!lid) { showToast("발급할 라벨을 고르세요"); return; }
    const n = parseInt(qty, 10);
    if (!(n >= 1 && n <= 2000)) { showToast("수량은 1~2000"); return; }
    const lb = data.items.find(x => String(x.id) === String(lid));
    const p = prj?.items.find(x => x.code === pcode);
    if (!window.confirm(
      `${lb.명의}\n${lb.모델명} · ${n}개를 발급합니다.\n` +
      (p ? `사업: ${p.code} ${p.name}\n\n`
         : "사업: 지정 안 함 — 사업 대조에서 어느 사업 몫인지 못 가림 (나중에 발급 이력에서 지정)\n\n") +
      `발급된 번호는 제품에 붙는 표시라 되돌리거나 재사용할 수 없습니다.\n진행할까요?`)) return;
    setBusy(true);
    try {
      const r = await api("/serials/blocks", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 라벨_id: Number(lid), 수량: n, 발급자: issuer, 비고: note,
                              프로젝트코드: pcode }),
      });
      setLast({
        ...r,
        범위: `${r.시작} ~ ${r.끝}`,
        명의: lb.명의,
        모델명: lb.모델명,
        개체수: r.수량,
        가로mm: lb.가로mm,
        세로mm: lb.세로mm,
      });
      showToast(`${r.수량}개 발급됨: ${r.시작} ~ ${r.끝}` + (r.경고 ? ` · ${r.경고}` : ""));
      setNote("");
      load(); onChanged();
    } catch (e) { showToast(errText(e)); } finally { setBusy(false); }
  };

  if (loadError) return <LoadError message={loadError} onRetry={retryLoad} />;
  if (!data) return <div className="loading">불러오는 중…</div>;
  const byCo = {};
  data.items.forEach(l => { (byCo[l.명의] = byCo[l.명의] || []).push(l); });
  const sel = data.items.find(x => String(x.id) === String(lid));

  return (
    <div className="sr-issue">
      <div className="sr-card sr-printer">
        <div className="sr-printer-head">
          <h3>라벨 프린터</h3>
          <button className="btn-sm ghost" onClick={loadPrinter}>새로 확인</button>
        </div>
        {!printer ? (
          <div className="dp-hint">라벨 프린터 확인 중…</div>
        ) : printer.error ? (
          <div className="sr-printer-error">{printer.error}</div>
        ) : (
          <div className="sr-printer-body">
            <span className={"sr-printer-dot " + (printer.ready ? "ok" : "bad")} />
            <b>{printer.printer}</b>
            <span className="muted">{printer.port} · {printer.dpi}dpi · 대기 {printer.jobs}건</span>
            {/* 드라이버가 이 값을 안 줄 때가 있다 — 그때 화면 전체가 죽으면 안 된다 */}
            {printer.printable_mm && (
              <span className="muted">70×40mm 출력 가능 영역 {printer.printable_mm.join("×")}mm</span>
            )}
          </div>
        )}
        <div className="sr-actions">
          <button className="btn-sm" onClick={() => openImage("/serials/printer/test-preview?width_mm=70&height_mm=40") }>
            한글 미리보기
          </button>
          {isAdmin && (
            <button className="btn-sm" disabled={printing || !printer || printer.error}
                    onClick={printTest}>
              {printing ? "전송 중…" : "한글 시험 1장"}
            </button>
          )}
          <span className="dp-hint">Windows 글꼴을 이미지로 출력 · 현재 라벨 70×40mm 기준</span>
        </div>
      </div>

      {isAdmin && (
        <div className="sr-card">
          <h3>새로 발급</h3>
          <div className="sr-form">
            <label>라벨(명의·모델)</label>
            <select value={lid} onChange={e => setLid(e.target.value)}>
              <option value="">— 고르세요 —</option>
              {Object.keys(byCo).sort((a, b) => {
                const fa = byCo[a][0].자사, fb = byCo[b][0].자사;
                return fa !== fb ? fb - fa : a.localeCompare(b);
              }).map(co => (
                <optgroup key={co} label={`${co}${byCo[co][0].자사 ? "" : " (하청 명의)"}`}>
                  {byCo[co].map(l => (
                    <option key={l.id} value={l.id}>
                      [{l.제품군}] {l.모델명}{l.인증번호 ? ` · ${l.인증번호}` : " · 인증번호 없음"}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <label>수량</label>
            <input type="number" min="1" max="2000" value={qty}
                   onChange={e => setQty(e.target.value)} />
            <label>발급자</label>
            <input value={issuer} placeholder="이름 (선택)" onChange={e => setIssuer(e.target.value)} />
            <label>비고</label>
            <input value={note} placeholder="용도·발주번호 등 (선택)" onChange={e => setNote(e.target.value)} />
            <label>사업(회계 프로그램)</label>
            <ProjectSelect prj={prj} 명의코드={sel?.명의코드} value={pcode} onChange={setPcode} />
          </div>
          {sel && (
            <div className={"sr-preview" + (sel.자사 ? "" : " oem")}>
              <b>{sel.다음번호 || `${sel.명의코드}-${sel.제품군}-${String(new Date().getFullYear() % 100).padStart(2, "0")}-00000`}</b>
              <span className="muted">
                {sel.다음번호 ? " 부터 찍힘" : " 형태로 찍힘"} · 제조사 “{sel.명의}”
              </span>
              {!sel.자사 && <span className="sr-oem-tag">하청 명의</span>}
              {!sel.인증번호 && <span className="sr-warn">인증번호가 비어 있음 — 라벨 서식에서 채우세요</span>}
            </div>
          )}
          <div className="sr-actions">
            <button className="btn primary" disabled={busy || !lid} onClick={issue}>
              {busy ? "발급 중…" : "발급"}
            </button>
            <span className="dp-hint">번호는 명의·제품군별로 이어서 매겨짐. 취소·재사용 불가</span>
          </div>
          {last && (
            <div className="sr-last">
              방금 발급: <b>{last.시작} ~ {last.끝}</b> ({last.수량}개)
              <a className="btn-sm" href={`/serials/blocks/${last.id}/csv`}>라벨 CSV</a>
              <a className="btn-sm" href={`/serials/blocks/${last.id}/csv?enc=cp949`} title="엑셀에서 열 때 한글이 안 깨지는 인코딩(cp949)">CSV(엑셀용)</a>
              <button className="btn-sm" onClick={() => blockPreview(last.id)}>
                미리보기
              </button>
              <button className="btn-sm primary" disabled={printing} onClick={() => printBlock(last)}>
                직접 인쇄
              </button>
            </div>
          )}
        </div>
      )}

      <div className="sr-card">
        <h3>발급 이력</h3>
        <div className="sr-mfg">
          <label>
            제조년월
            <input type="month" value={mfg} max={monthsAhead(12)}
                   onChange={e => setMfg(e.target.value)} />
          </label>
          {mfg > thisMonth() && <span className="sr-owed">앞으로 올 달 — 미리 뽑는 중</span>}
          <span className="dp-hint">
            라벨에 찍힐 값. 서식에 박혀 있는 옛 날짜를 인쇄할 때 갈아끼움.
            기본은 이번 달이고, 예전 물건이면 그 달로, 다음 달 납품분을 미리 뽑을 때는
            그 달로 바꾸면 됨 (12개월 뒤까지)
          </span>
        </div>
        {blocks && blocks.length > 0 && (
          <div className="sr-filter">
            <input placeholder="범위·모델·품명·인증번호·인계처·현장·비고 검색"
                   value={거르기.q} style={{ width: 260 }}
                   onChange={e => set거르기({ ...거르기, q: e.target.value })} />
            <select value={거르기.명의}
                    onChange={e => set거르기({ ...거르기, 명의: e.target.value })}>
              <option value="">명의 전체</option>
              {[...new Map(blocks.map(b => [b.명의코드, b])).values()]
                .sort((a, b) => (b.자사 - a.자사) || a.명의코드.localeCompare(b.명의코드))
                .map(b => (
                  <option key={b.명의코드} value={b.명의코드}>
                    {b.명의코드} · {b.명의}{b.자사 ? "" : " (하청)"}
                  </option>
                ))}
            </select>
            <select value={거르기.제품군}
                    onChange={e => set거르기({ ...거르기, 제품군: e.target.value })}>
              <option value="">제품군 전체</option>
              {[...new Set(blocks.map(b => b.제품군))].sort()
                .map(f => <option key={f} value={f}>{f}</option>)}
            </select>
            <select value={거르기.인계}
                    onChange={e => set거르기({ ...거르기, 인계: e.target.value })}>
              <option value="">인계 전체</option>
              <option value="사내">사내 보관</option>
              <option value="인계">인계됨</option>
              <option value="밀림">사용보고 없음</option>
              <option value="사업없음">사업 미지정</option>
            </select>
            <span className="dp-hint">
              {보일블록.length === blocks.length
                ? `${blocks.length}건`
                : `${blocks.length}건 중 ${보일블록.length}건`}
            </span>
          </div>
        )}
        {!보일블록.length ? (
          <div className="dp-hint">
            {blocks && blocks.length ? "거른 조건에 맞는 블록이 없음" : "아직 발급된 블록이 없음"}
          </div>
        ) : (
          <table className="dp-table">
            <thead><tr>
              <th style={{ width: "22%" }}>범위</th><th style={{ width: "5%" }}>수량</th>
              <th style={{ width: "16%" }}>명의</th><th style={{ width: "14%" }}>모델</th>
              <th style={{ width: "8%" }}>규격</th>
              <th style={{ width: "10%" }}>발급</th>
              <th style={{ width: "10%" }}>인쇄</th>
              <th style={{ width: "16%" }}>인계 · 현장</th><th></th>
            </tr></thead>
            <tbody>
              {보일블록.map(b => (
                <React.Fragment key={b.id}>
                <tr>
                  <td className="mono">{b.범위}</td>
                  <td>{b.개체수}</td>
                  <td>{b.명의}{b.자사 ? "" : <span className="sr-oem-tag">하청</span>}
                    <BlockProject block={b} prj={prj} isAdmin={isAdmin} showToast={showToast}
                                  onDone={load} />
                  </td>
                  {/* 비고와 라벨이 다른 블록 — 뽑기 전에 표에서 먼저 보이게 */}
                  <td>{b.모델명}
                    {b.경고 && <span className="sr-warn-tag" title={b.경고}>비고 불일치</span>}
                  </td>
                  <td className={"mono" + (b.규격확인 ? "" : " muted")}>
                    {b.가로mm ? `${b.가로mm}×${b.세로mm}` : "—"}
                  </td>
                  <td className="muted">{(b.created_at || "").slice(5, 16)}{b.발급자 ? ` · ${b.발급자}` : ""}</td>
                  <td className={b.인쇄횟수 ? "" : "sr-owed"}>
                    {b.인쇄횟수 ? (
                      <>
                        <b className={"mono" + (b.인쇄부족 ? " sr-owed" : "")}>
                          {b.인쇄장수}/{b.개체수}장
                        </b>
                        <div className="mono muted">
                          {(b.마지막인쇄 || "").slice(5, 16)}
                          {b.인쇄횟수 > 1 ? ` · ${b.인쇄횟수}번` : ""}
                        </div>
                      </>
                    ) : "안 찍음"}
                  </td>
                  <td className={b.보고밀림 ? "sr-owed" : ""}>
                    {b.인계처 ? (
                      <>
                        <b>{b.인계처}</b>
                        {b.현장 ? <div className="muted">{b.현장}</div> : null}
                        <div className="mono muted">
                          {(b.인계일 || "").slice(2)}
                          {b.보고됨
                            ? ` · 보고 ${b.보고합}/${b.개체수}`
                            : " · 사용보고 없음"}
                        </div>
                      </>
                    ) : <span className="muted">사내 보관</span>}
                  </td>
                  <td className="sr-dl">
                    <a className="btn-sm" href={`/serials/blocks/${b.id}/csv`}>CSV</a>
                    <a className="btn-sm" href={`/serials/blocks/${b.id}/csv?enc=cp949`} title="엑셀에서 열 때 한글이 안 깨지는 인코딩(cp949)">엑셀용</a>
                    <button className="btn-sm" onClick={() => blockPreview(b.id)}>
                      미리보기
                    </button>
                    {isAdmin && (
                      <button className="btn-sm primary" disabled={printing} onClick={() => printBlock(b)}>
                        직접 인쇄
                      </button>
                    )}
                    {isAdmin && (
                      <button className={"btn-sm" + (b.보고밀림 ? " warn" : "")}
                              onClick={() => set연블록(연블록 === b.id ? null : b.id)}>
                        {b.인계처 ? "인계 내역" : "인계"}
                      </button>
                    )}
                  </td>
                </tr>
                {연블록 === b.id && (
                  <BlockTrace block={b} showToast={showToast}
                              onDone={() => { load(); onChanged && onChanged(); }}
                              onClose={() => set연블록(null)} />
                )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        )}
        <div className="dp-hint" style={{ marginTop: 8 }}>
          CSV는 라벨 프린터 프로그램에 물리는 용도. 엑셀에서 한글이 깨지면 '엑셀용' 쪽을 쓰면 됨.
          하도처에 스티커를 넘겼으면 <b>인계</b>를 눌러 어느 업체·어느 현장으로 갔는지
          남길 것 — 그 뒤로는 낱장 추적이 안 되고 이 기록이 유일한 근거가 됨
        </div>
      </div>
    </div>
  );
}
