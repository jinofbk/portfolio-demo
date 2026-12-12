// KC 시리얼 · 라벨 서식  (pages/serial.jsx 1316~1472행에서 그대로 옮김, 2026-10-04)
import { LoadError, useLoadError } from "../../ui/load-error.jsx";
import { useCallback, useEffect, useState } from "react";
import { api } from "../../lib/api.js";
import { mm } from "../../lib/format.js";
import { LabelCloneModal, LabelEditModal, LabelPreviewModal, LabelSpecModal } from "../label.jsx";

// ─── 라벨 서식 ─────────────────────────────────────────────
export function SerialLabels({ showToast, isAdmin, onChanged }) {
  const { loadError, failLoad, clearLoadError, attempt, retryLoad } = useLoadError();
  const [data, setData] = useState(null);
  const [q, setQ] = useState("");
  const [scope, setScope] = useState("");        // "" | "1"(자사) | "0"(하청)
  const [editing, setEditing] = useState(null);  // null | {} | 행
  const [preview, setPreview] = useState(null);  // 서식 미리보기 대상
  const [ezpx, setEzpx] = useState(null);       // 서식(.ezpx) 편집 대상
  const [cloning, setCloning] = useState(null); // 서식 파일을 새로 만들 대상

  const load = useCallback(() => {
    clearLoadError();
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    if (scope !== "") p.set("자사", scope);
    api(`/serials/labels?${p}`).then(setData)
      .catch(failLoad);
  }, [q, scope, attempt]);
  useEffect(() => { load(); }, [load]);

  // 규격은 인쇄 결과가 바로 달라지는 값이라 '추정'과 '확인됨'을 눈으로 갈라둔다
  const sizeCell = (l) => {
    if (!l.가로mm) return <span className="sr-warn">미지정</span>;
    return (
      <span className={"sr-size" + (l.규격확인 ? " ok" : "")}
            title={l.내용가로mm
              ? `서식 내용 ${l.내용가로mm} x ${l.내용세로mm} mm`
              : "서식 실측값 없음"}>
        {l.가로mm}×{l.세로mm}
        {!l.규격확인 && <span className="sr-est">추정</span>}
      </span>
    );
  };

  if (loadError) return <LoadError message={loadError} onRetry={retryLoad} />;
  if (!data) return <div className="loading">불러오는 중…</div>;
  const byCo = {};
  data.items.forEach(l => { (byCo[`${l.명의코드}\u0000${l.명의}`] = byCo[`${l.명의코드}\u0000${l.명의}`] || []).push(l); });
  const keys = Object.keys(byCo).sort((a, b) => {
    const fa = byCo[a][0].자사, fb = byCo[b][0].자사;
    return fa !== fb ? fb - fa : a.localeCompare(b);
  });

  return (
    <div className="sr-labels">
      <div className="sr-card">
        <div className="sr-filter">
          <input placeholder="명의·모델·인증번호 검색" value={q}
                 onChange={e => setQ(e.target.value)} style={{ width: 200 }} />
          <select value={scope} onChange={e => setScope(e.target.value)}>
            <option value="">전체 명의</option>
            <option value="1">자사 명의</option>
            <option value="0">하청 명의</option>
          </select>
          <span className="dp-hint">{data.items.length}종</span>
          {isAdmin && <button className="btn-sm" onClick={() => setEditing({})}>+ 라벨 추가</button>}
        </div>
        <div className="dp-hint">
          라벨 한 종 = 발급 대상 하나. <b>명의코드</b>가 시리얼 앞에 붙고(HMN-MCU-26-0001),
          <b> 제품군</b>이 가운데 들어감. 하청으로 받은 물건은 그 업체 명의의 KC 인증으로
          나가므로 명의가 우리와 다름. <b>용지 규격</b>은 서식(.ezpx)에 안 들어 있어 여기서
          관리함 — 인쇄 명령의 가로·세로가 이 값이며, <span className="sr-est">추정</span>은
          서식 내용을 재서 짐작한 값이라 실물 확인이 필요함.
        </div>
      </div>

      {keys.map(k => {
        const rows = byCo[k];
        const [code, name] = k.split("\u0000");
        return (
          <div key={k} className="sr-card">
            <h3>
              <span className="sr-fam">{code}</span> {name}
              {!rows[0].자사 && <span className="sr-oem-tag">하청 명의</span>}
              <span className="muted"> ({rows.length}종)</span>
            </h3>
            <table className="dp-table sr-certs">
              <thead><tr>
                <th style={{ width: "7%" }}>제품군</th><th style={{ width: "18%" }}>모델명</th>
                <th style={{ width: "16%" }}>품명</th><th style={{ width: "20%" }}>인증번호</th>
                <th style={{ width: "11%" }}>용지 규격</th>
                <th style={{ width: "12%" }}>발급 현황</th>
                <th style={{ width: "12%" }}>서식</th><th style={{ width: "6%" }}></th>
              </tr></thead>
              <tbody>
                {rows.map(l => (
                  <tr key={l.id} className={l.발급중지 ? "sr-stopped" : ""}>
                    <td>{l.제품군 ? <span className="sr-fam">{l.제품군}</span>
                                  : <span className="sr-warn">미지정</span>}</td>
                    <td>{l.모델명}</td>
                    <td className="muted">{l.품명 || "—"}</td>
                    <td className="mono muted">
                      {l.인증번호 || <span className="sr-warn">없음</span>}
                    </td>
                    <td>{sizeCell(l)}</td>
                    <td className="muted">
                      {Object.keys(l.발급현황 || {}).length
                        ? Object.entries(l.발급현황).map(([s, n]) => `${s} ${n}`).join(" · ")
                        : "—"}
                      {l.발급중지 ? " · 발급중지" : ""}
                    </td>
                    <td className="muted" title={l.ezpx파일 || ""}>
                      {l.ezpx파일 ? (
                        <>
                          <button className="btn-sm" onClick={() => setPreview(l)}>미리보기</button>
                          {isAdmin && (
                            <button className="btn-sm" onClick={() => setEzpx(l)}>그리기</button>
                          )}
                        </>
                      ) : isAdmin
                        ? <button className="btn-sm" onClick={() => setCloning(l)}>서식 만들기</button>
                        : "—"}
                    </td>
                    <td>{isAdmin && (
                      <button className="btn-sm" onClick={() => setEditing(l)}
                              title="명의·모델명·인증번호·용지 규격 등 라벨 정보">정보</button>
                    )}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}

      {editing !== null && (
        <LabelSpecModal spec={editing} showToast={showToast}
                        onClose={() => setEditing(null)}
                        onSaved={() => { setEditing(null); load(); onChanged(); }} />
      )}
      {preview && (
        <LabelPreviewModal spec={preview} showToast={showToast}
                           onClose={() => setPreview(null)}
                           onEdit={() => { setEditing(preview); setPreview(null); }}
                           onEditEzpx={() => { setEzpx(preview); setPreview(null); }} />
      )}
      {ezpx && (
        <LabelEditModal spec={ezpx} showToast={showToast}
                        onClose={() => setEzpx(null)}
                        onSaved={() => load()} />
      )}
      {cloning && (
        <LabelCloneModal
          spec={cloning}
          후보={(data?.items || []).filter(l => l.ezpx파일)}
          showToast={showToast}
          onClose={() => setCloning(null)}
          onDone={(파일) => {      // 만들자마자 편집기로 — 글자를 바꿔야 쓸 수 있으므로
            // cloning 은 '파일이 없던 시점'의 정보라, 새 경로를 얹어 넘겨야
            // 편집기가 다시 '파일 없음'을 만나지 않는다
            const 대상 = { ...cloning, ezpx파일: 파일 };
            setCloning(null);
            load();
            setEzpx(대상);
          }} />
      )}
    </div>
  );
}
