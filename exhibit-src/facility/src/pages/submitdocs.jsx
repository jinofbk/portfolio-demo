/* 서류 모음 — Z:\문서\제출서류 양식 을 읽기 전용으로 보여 준다 (scripts/routers/submit_docs.py).
 * 양식(품질보증서·확약서)·협력업체 서류·자사 서류를 찾아 내려받는 화면.
 * `서류` 권한이 있으면 협력업체 목록을 고치고(업체 관리) 폴더를 다시 모을 수 있다(목록 갱신, 2026-11-20). */
import React, { useState, useEffect, useMemo } from "react";
import { api, API_BASE, errText } from "../lib/api.js";

const 구분이름 = (g) => (g || "").replace(/^\d+_/, "");
const 보기주소 = (d) => `${API_BASE}/submit-docs/preview?path=${encodeURIComponent(d.경로)}`;
const 받기주소 = (d) => `${API_BASE}/submit-docs/file?path=${encodeURIComponent(d.경로)}`;

const 선 = (path) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"
       strokeLinecap="round" strokeLinejoin="round">{path}</svg>
);
const 아이콘 = {
  보기: 선(<><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>),
  인쇄: 선(<><path d="M6 9V3h12v6" /><rect x="3" y="9" width="18" height="8" rx="2" /><path d="M6 14h12v7H6z" /></>),
  받기: 선(<><path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M4 21h16" /></>),
};

// 숨은 iframe 에 미리보기(PDF·그림)를 띄워 그 창에서 인쇄 대화상자를 연다.
// 폰 브라우저는 iframe 인쇄가 안 되는 경우가 많아 새 탭으로 열어 거기서 공유·인쇄.
function 인쇄(url) {
  if (window.matchMedia("(pointer: coarse)").matches) { window.open(url, "_blank"); return; }
  document.getElementById("sd-print")?.remove();
  const f = document.createElement("iframe");
  f.id = "sd-print";
  f.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
  f.onload = () => setTimeout(() => {
    try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { window.open(url, "_blank"); }
  }, 400);  // PDF 뷰어가 문서를 다 그린 뒤 인쇄해야 빈 쪽이 안 나옴
  f.src = url;
  document.body.appendChild(f);
}

/* 파일명 칸 + 아이콘 칸 — 일반 표와 '갱신 필요' 표가 같이 쓴다.
 * 확장자는 이름에서 떼어 작은 꼬리표로(양식은 hwp 냐 pdf 냐가 중요해서 지우진 않음) */
function 이름칸(d, 아래) {
  const m = d.파일.match(/^(.*)\.([^.]+)$/);
  return (
    <td className="sd-name">
      <a href={d.미리보기 ? 보기주소(d) : 받기주소(d)} target="_blank" rel="noreferrer"
         title={d.파일}>{m ? m[1] : d.파일}</a>
      {m && <span className="sd-ext">{m[2].toUpperCase()}</span>}
      {아래}
    </td>
  );
}
function 동작칸(d) {
  return (
    <td className="sd-acts">
      {/* 미리보기가 없는 파일(pptx 등)도 빈 자리를 두어 내려받기 아이콘이 줄마다 같은 자리에 */}
      {d.미리보기 ? <a className="sd-ic" href={보기주소(d)} target="_blank" rel="noreferrer"
                       title="미리보기" aria-label="미리보기">{아이콘.보기}</a> : <span className="sd-ic sd-blank" />}
      {d.미리보기 ? <button className="sd-ic" onClick={() => 인쇄(보기주소(d))}
                            title="인쇄" aria-label="인쇄">{아이콘.인쇄}</button> : <span className="sd-ic sd-blank" />}
      <a className="sd-ic" href={받기주소(d)} title="내려받기" aria-label="내려받기">{아이콘.받기}</a>
    </td>
  );
}

// 협력업체 목록 — 이름 = 05_협력업체 서류 아래 폴더 이름, 찾을 낱말 = 파일명·폴더명에서 그 업체로 볼 글자
function VendorsModal({ onClose, showToast }) {
  const [rows, setRows] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    api("/submit-docs/vendors").then(v => setRows(v.map(x => ({ name: x.name, al: x.aliases.join(", ") }))))
      .catch(e => setErr(errText(e)));
  }, []);
  const set = (i, k, v) => setRows(rows.map((r, n) => n === i ? { ...r, [k]: v } : r));
  const save = async () => {
    setBusy(true); setErr("");
    try {
      await api("/submit-docs/vendors", {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vendors: rows.filter(r => r.name.trim()).map(r => ({ name: r.name, aliases: r.al.split(",") })) }),
      });
      showToast && showToast("업체 목록을 저장했습니다. `목록 갱신` 을 해야 폴더에 반영됩니다");
      onClose();
    } catch (e) { setErr(errText(e)); }
    setBusy(false);
  };
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal modal-export" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>협력업체 관리</h2>
        <div className="id-line">업체 이름은 서류 모음의 폴더 이름이 됩니다. 찾을 낱말은 파일 이름이나 바로 위 폴더 이름에 들어 있으면 그 업체 서류로 보는 글자입니다.
          쉼표로 여러 개, 2글자 이상. 다른 업체 이름과 겹치는 짧은 낱말은 피하세요.</div>
        {err && <div className="id-line" style={{ color: "var(--danger, #c00)", marginTop: 8 }}>{err}</div>}
        {!rows ? <div className="loading">불러오는 중…</div> : (
          <table className="dp-table" style={{ marginTop: 12, width: "100%" }}>
            <thead><tr><th style={{ width: "38%" }}>업체 이름</th><th>찾을 낱말</th><th style={{ width: 44 }} /></tr></thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i}>
                  <td><input type="text" value={r.name} style={{ width: "100%" }} onChange={e => set(i, "name", e.target.value)} /></td>
                  <td><input type="text" value={r.al} style={{ width: "100%" }} onChange={e => set(i, "al", e.target.value)} /></td>
                  <td><button className="btn-sm" title="이 업체 빼기" aria-label="이 업체 빼기"
                              onClick={() => setRows(rows.filter((_, n) => n !== i))}>×</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <div className="modal-actions">
          <button className="btn" onClick={() => rows && setRows([...rows, { name: "", al: "" }])}>+ 업체 추가</button>
          <button className="btn" onClick={onClose}>취소</button>
          <button className="btn primary" disabled={busy || !rows} onClick={save}>{busy ? "저장 중…" : "저장"}</button>
        </div>
      </div>
    </div>
  );
}

// 서류를 찾는 곳 — 자사 서류 규칙·통째 복사·위치만 (전엔 코드에 박혀 있었다)
const 방식 = [["one", "최신 1개"], ["each", "이름별 최신 1개씩"], ["all", "전부"]];
function RowsTable({ title, hint, cols, rows, setRows, blank }) {
  const set = (i, k, v) => setRows(rows.map((r, n) => n === i ? { ...r, [k]: v } : r));
  return (
    <div style={{ marginTop: 18 }}>
      <b>{title}</b> <span className="id-line">{hint}</span>
      <div style={{ overflowX: "auto" }}>
        <table className="dp-table" style={{ marginTop: 6, width: "100%", minWidth: 760 }}>
          <thead><tr>{cols.map(c => <th key={c.k} style={{ width: c.w }}>{c.t}</th>)}<th style={{ width: 44 }} /></tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {cols.map(c => (
                  <td key={c.k} style={{ verticalAlign: "top" }}>
                    {c.type === "lines" ? <textarea value={r[c.k]} rows={Math.max(1, r[c.k].split("\n").length)} aria-label={c.t}
                                                    style={{ width: "100%", resize: "vertical" }} onChange={e => set(i, c.k, e.target.value)} />
                      : c.type === "mode" ? <select value={r[c.k]} aria-label={c.t} onChange={e => set(i, c.k, e.target.value)}>
                          {방식.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
                      : <input type="text" value={r[c.k]} aria-label={c.t} style={{ width: "100%" }} onChange={e => set(i, c.k, e.target.value)} />}
                  </td>
                ))}
                <td><button className="btn-sm" title="이 줄 빼기" aria-label="이 줄 빼기"
                            onClick={() => setRows(rows.filter((_, n) => n !== i))}>×</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="btn-sm" style={{ marginTop: 6 }} onClick={() => setRows([...rows, { ...blank }])}>+ 줄 추가</button>
    </div>
  );
}

function RulesModal({ onClose, showToast }) {
  const [d, setD] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const 펴기 = (r) => ({ ...r, roots: r.roots.join("\n") });
  useEffect(() => {
    api("/submit-docs/rules").then(v => setD({ own: v.own.map(펴기), whole: v.whole.map(펴기), link: v.link.map(펴기), index: v.index || "" }))
      .catch(e => setErr(errText(e)));
  }, []);
  const 접기 = (r) => ({ ...r, roots: r.roots.split("\n") });
  const save = async () => {
    setBusy(true); setErr("");
    try {
      await api("/submit-docs/rules", {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ own: d.own.map(접기), whole: d.whole.map(접기), link: d.link.map(접기), index: d.index }),
      });
      showToast && showToast("저장했습니다. `목록 갱신` 을 해야 폴더에 반영됩니다");
      onClose();
    } catch (e) { setErr(errText(e)); }
    setBusy(false);
  };
  const part = (k) => (rows) => setD({ ...d, [k]: rows });
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal modal-export" style={{ width: "min(1180px, 96vw)", maxWidth: "none" }} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>서류 위치 관리</h2>
        <div className="id-line">`목록 갱신` 이 어느 공유 폴더에서 무엇을 찾아 올지 정합니다. 공유 폴더의 구조나 이름이 바뀌면 여기서 경로를 고치세요.
          경로는 서버 PC 에서 보이는 그대로(드라이브 문자부터) 적습니다.</div>
        {err && <div className="id-line" style={{ color: "var(--danger, #c00)", marginTop: 8 }}>{err}</div>}
        {!d ? <div className="loading">불러오는 중…</div> : <>
          <RowsTable title="자사 서류" hint="찾을 폴더 안에서 파일 이름이 규칙에 맞는 것을 골라 `자사 서류` 아래 그 폴더로 복사합니다. 찾을 폴더는 한 줄에 하나."
               rows={d.own} setRows={part("own")} blank={{ sub: "", roots: "", pattern: "", mode: "one", note: "" }}
               cols={[{ k: "sub", t: "넣을 폴더 (명의\\종류)", w: "17%" }, { k: "roots", t: "찾을 폴더", type: "lines", w: "35%" },
                      { k: "pattern", t: "파일 이름 규칙", w: "20%" }, { k: "mode", t: "고르는 방식", type: "mode", w: "12%" }, { k: "note", t: "비고" }]} />
          <div className="id-line" style={{ marginTop: 6 }}>파일 이름 규칙: 이름에 들어 있는 낱말을 적습니다. `A|B` 는 A 또는 B, `A.*B` 는 A 뒤에 B, `.?` 는 사이에 글자 하나가 있어도 됨,
            `^(?!.*(A|B)).*C` 는 A·B 가 없고 C 가 있는 것.</div>
          <RowsTable title="통째로 복사" hint="업체 도장·체크리스트·견적서 양식처럼 폴더나 파일을 그대로 복사합니다."
               rows={d.whole} setRows={part("whole")} blank={{ sub: "08_시방·체크리스트", roots: "", pattern: "", mode: "", note: "" }}
               cols={[{ k: "sub", t: "넣을 폴더", w: "26%" }, { k: "roots", t: "원본 위치 (폴더 또는 파일)", w: "52%" }, { k: "note", t: "비고" }]} />
          <RowsTable title="위치만 적어 둘 곳" hint="복사하지 않고 목록 엑셀의 `위치만` 시트에 적습니다."
               rows={d.link} setRows={part("link")} blank={{ sub: "", roots: "", pattern: "", mode: "", note: "" }}
               cols={[{ k: "sub", t: "무엇", w: "26%" }, { k: "roots", t: "위치", w: "52%" }, { k: "note", t: "비고" }]} />
          <div style={{ marginTop: 18 }}>
            <b>드라이브 색인 폴더</b> <span className="id-line">공유 드라이브 전체 파일 목록을 두는 곳입니다. 서버 PC 가 하루 한 번 새로 만들고, 협력업체 서류의 최신본을 여기서 찾습니다.</span>
            <input type="text" value={d.index} aria-label="드라이브 색인 폴더" style={{ width: "100%", marginTop: 6 }}
                   onChange={e => setD({ ...d, index: e.target.value })} />
          </div>
        </>}
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>취소</button>
          <button className="btn primary" disabled={busy || !d} onClick={save}>{busy ? "저장 중…" : "저장"}</button>
        </div>
      </div>
    </div>
  );
}

// 목록 갱신 — 먼저 무엇이 바뀔지 보여 주고, 확인하면 폴더를 다시 모은다
function CollectModal({ onClose, onDone, showToast }) {
  const [res, setRes] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(true);
  const run = (apply) => {
    setBusy(true); setErr("");
    api("/submit-docs/collect" + (apply ? "?apply=true" : ""), { method: "POST" })
      .then(r => { setRes(r); if (apply) { showToast && showToast("서류 모음을 갱신했습니다"); onDone(); } })
      .catch(e => setErr(errText(e))).finally(() => setBusy(false));
  };
  useEffect(() => run(false), []);
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal modal-export" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>목록 갱신</h2>
        <div className="id-line">공유 폴더에서 협력업체·자사 서류의 최신본을 찾아 서류 모음에 복사하고 목록을 새로 씁니다.
          원본은 건드리지 않고, 옛 판은 지우지 않고 `_지난판` 폴더로 옮깁니다. 공유 폴더가 커서 1~2분 걸릴 수 있습니다.</div>
        {err && <div className="id-line" style={{ color: "var(--danger, #c00)", marginTop: 8 }}>{err}</div>}
        {busy && <div className="loading">{res ? "갱신하는 중…" : "살펴보는 중…"}</div>}
        {res && !busy && (
          <div style={{ marginTop: 12 }}>
            <div><b>{res.적용 ? "복사했음" : "새로 복사할 파일"} {res.복사}개</b> · 업체 {res.업체}곳
              <span className="id-line" style={{ marginLeft: 8 }}>{res.색인 ? `드라이브 색인 ${res.색인날짜} 기준`
                : "드라이브 색인이 없어 자사 서류만 다시 모읍니다. 협력업체 서류는 `_받은서류` 의 새 서류만 더하고 있던 것은 그대로 둡니다"}</span></div>
            <div style={{ marginTop: 10 }}><b>{res.적용 ? "지난판으로 옮겼음" : "지난판으로 옮길 파일"} {res.지난판.length}개</b></div>
            {res.지난판.length > 0 && <ul style={{ margin: "6px 0 0", paddingLeft: 18, maxHeight: 180, overflow: "auto" }}>
              {res.지난판.map(f => <li key={f}>{f}</li>)}</ul>}
            {res.없음.length > 0 && <>
              <div style={{ marginTop: 10 }}><b>원본을 못 찾음 {res.없음.length}곳</b></div>
              <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>{res.없음.map(f => <li key={f}>{f}</li>)}</ul></>}
          </div>
        )}
        <div className="modal-actions">
          <button className="btn" onClick={onClose}>닫기</button>
          {res && !res.적용 && <button className="btn primary" disabled={busy} onClick={() => run(true)}>갱신하기</button>}
        </div>
      </div>
    </div>
  );
}

export function SubmitDocsPage({ showToast, canEdit }) {
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");
  const [group, setGroup] = useState("");
  const [q, setQ] = useState("");
  const [modal, setModal] = useState("");   // "vendors" | "rules" | "collect"
  const load = () => api("/submit-docs").then(setData).catch(e => setErr(e.message));
  useEffect(() => { load(); }, []);

  const groups = useMemo(() => data ? [...new Set(data.items.map(i => i.구분))] : [], [data]);
  const shown = useMemo(() => {
    if (!data) return [];
    const k = q.trim().toLowerCase();
    return data.items.filter(i => (!group || i.구분 === group)
      && (!k || `${i.폴더} ${i.파일} ${i.비고 || ""}`.toLowerCase().includes(k)));
  }, [data, group, q]);

  if (err) return <div className="materials-page"><div className="loading">불러오기 실패: {err}</div></div>;
  if (!data) return <div className="materials-page"><div className="loading">불러오는 중…</div></div>;

  // 2단계(구분 › 업체·법인·양식)로 묶고, 그 아래 폴더(사업자등록증·통장사본 등 한 개짜리 종류)는
  // 따로 제목을 만들지 않고 행 앞 '종류' 칸으로 — 종류마다 제목+표 한 칸씩이면 화면이 길어짐
  const byFolder = {};
  shown.forEach(i => {
    const parts = i.폴더.split("\\");
    const key = parts.slice(0, 2).join("\\");
    (byFolder[key] = byFolder[key] || []).push({ ...i, 종류: parts.slice(2).map(구분이름).join(" › ") });
  });

  return (
    <div className="materials-page">
      <div className="renewal-head">
        <span className="summary">
          {shown.length} / {data.items.length}개
          {data.갱신필요.length > 0 && <span className="sum-chip over">갱신 필요 {data.갱신필요.length}</span>}
          <span className="dp-hint" style={{ marginLeft: 8 }}>날짜 = 파일 날짜(발급일 아님) · 업체 서류는 상호 확인 후 사용</span>
        </span>
        <div className="filter">
          <input type="text" placeholder="업체·서류명 검색" value={q}
                 onChange={e => setQ(e.target.value)} style={{ width: 180 }} />
          {canEdit && <button className="btn-sm" style={{ marginLeft: 6 }} onClick={() => setModal("vendors")}>업체 관리</button>}
          {canEdit && <button className="btn-sm" style={{ marginLeft: 6 }} onClick={() => setModal("rules")}>서류 위치 관리</button>}
          {canEdit && <button className="btn-sm" style={{ marginLeft: 6 }} onClick={() => setModal("collect")}>목록 갱신</button>}
        </div>
      </div>
      {modal === "vendors" && <VendorsModal onClose={() => setModal("")} showToast={showToast} />}
      {modal === "rules" && <RulesModal onClose={() => setModal("")} showToast={showToast} />}
      {modal === "collect" && <CollectModal onClose={() => setModal("")} onDone={load} showToast={showToast} />}
      <div className="corp-tabs scroll" style={{ marginBottom: 14 }}>
        <button className={group === "" ? "active" : ""} onClick={() => setGroup("")}>전체</button>
        {groups.map(g => (
          <button key={g} className={group === g ? "active" : ""} onClick={() => setGroup(g)}>{구분이름(g)}</button>
        ))}
      </div>

      {!q && !group && data.갱신필요.length > 0 && (
        <div className="mat-group">
          <div className="mat-group-title">갱신 필요 <span className="muted">(파일명 유효기간이 지난 자사 서류)</span></div>
          <table className="dp-table sd-table"><tbody>
            {data.갱신필요.map(r => {
              // 목록 쪽 같은 파일을 찾아 미리보기 여부·경로를 그대로 쓴다
              const 경로 = r.폴더 + "\\" + r.파일;
              const d = data.items.find(i => i.경로 === 경로) || { ...r, 경로, 미리보기: false };
              return (
                <tr key={경로} className="sd-over">
                  <td className="sd-kind">{구분이름(r.폴더.split("\\").pop())}</td>
                  {이름칸(d)}
                  <td className="sd-date" title="만료일">{r.만료일}</td>
                  {동작칸(d)}
                </tr>
              );
            })}
          </tbody></table>
        </div>
      )}

      {Object.entries(byFolder).map(([folder, items]) => {
        // 폴더 공통 메모(수집 규칙)는 제목 옆에 한 번만
        const 공통 = items.every(d => d.비고 === items[0].비고) ? items[0].비고 : null;
        const 종류칸 = items.some(d => d.종류);
        items.sort((a, b) => a.종류.localeCompare(b.종류, "ko") || a.파일.localeCompare(b.파일, "ko"));
        return (
        <div key={folder} className="mat-group">
          <div className="mat-group-title">{folder.split("\\").map(구분이름).join(" › ")} <span className="muted">({items.length}){공통 ? ` · ${공통}` : ""}</span></div>
          <table className="dp-table sd-table">
            <tbody>
              {items.map((d, n) => {
                // 같은 종류는 종류 칸을 합치고, 그 종류 안에서 비고가 다 같으면 종류 칸 아래 한 번만
                const 첫줄 = n === 0 || items[n - 1].종류 !== d.종류;
                const 묶음 = items.filter(x => x.종류 === d.종류);
                const 묶음비고 = !공통 && 묶음.every(x => x.비고 === d.비고) ? d.비고 : null;
                return (
                <tr key={d.경로}>
                  {종류칸 && 첫줄 && <td className="sd-kind" rowSpan={묶음.length}>
                    {d.종류}{묶음비고 && <div className="sd-note">{묶음비고}</div>}</td>}
                  {이름칸(d, !공통 && !(종류칸 && 묶음비고) && d.비고 && <div className="sd-note">{d.비고}</div>)}
                  <td className="sd-date">{d["파일 날짜"] || ""}</td>
                  {동작칸(d)}
                </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        );
      })}

      {!q && (group === "" || group.startsWith("05")) && data.받을서류.length > 0 && (
        <div className="mat-group">
          <div className="mat-group-title">협력업체 — 아직 없는 서류 <span className="muted">(견적·발주 때 같이 요청)</span></div>
          <table className="dp-table sd-table"><tbody>
            {data.받을서류.map(r => (
              <tr key={r.업체}><td style={{ width: 160 }}>{r.업체}</td><td>{r["없는 서류"]}</td></tr>
            ))}
          </tbody></table>
        </div>
      )}
    </div>
  );
}
