// KC 시리얼 · 사업 대조 — 사업별 필요한 스티커 대비 발급 수량  (pages/serial.jsx 682~837행에서 옮김, 2026-10-04)
// 2026-10-21: 필요 수량을 바플에서 읽음 — 물량 줄의 VCU 수량, 없으면 수주서의 '제어기' 줄.
//   8노선 엑셀(총계 시트) 표는 뺌. 수주서 합계와 노선별로 같았고(VMS 31 · LCS 77),
//   엑셀로는 수주서가 아직 없는 새 사업(교통안전·용인·안의)이 안 잡혔다.
import { useCallback, useEffect, useState } from "react";
import { api, errText } from "../../lib/api.js";

const 칸들 = ["VMS MCU", "VMS VCU", "LCS MCU", "LCS VCU"];

export function SerialRoute({ showToast }) {
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    setBusy(true); setErr("");
    api("/serials/route-check")
      .then(d => { setData(d); setErr(""); })
      .catch(e => { setData(null); setErr(errText(e)); })
      .finally(() => setBusy(false));
  }, []);
  useEffect(() => { load(); }, [load]);

  const 모름 = (data?.사업별 || []).filter(r => !r.필요 && r.코드).length;
  return (
    <div className="sr-card">
      <div className="sr-filter">
        <button className="btn-sm" disabled={busy} onClick={load}>
          {busy ? "읽는 중…" : "다시 읽기"}
        </button>
        <span className="dp-hint">필요 수량은 바플(buyflow)의 물량 줄 → 없으면 수주서에서 읽습니다</span>
      </div>

      {err && <div className="sr-warn" style={{ display: "block", marginBottom: 10 }}>{err}</div>}
      {!data && !err && <div className="loading">불러오는 중…</div>}

      {data && (
        <>
          <div className={"dkc-verdict" + (data.부족합계 ? " bad" : " ok")}>
            <div className="dkc-v-n mono">{data.부족합계}</div>
            <div className="dkc-v-t">
              <b>{data.부족합계 ? `모자란 스티커 ${data.부족합계}장` : "빠진 스티커 없음"}</b>
              <span>
                제어기 1대에 MCU 1장 + VCU 1장. 예비품(여유분)은 여기서 안 셉니다
                {모름 ? ` · 필요 수량을 모르는 사업 ${모름}곳은 합계에 안 들어갑니다` : ""}
              </span>
            </div>
          </div>
          {data.수주오류 && <div className="sr-warn" style={{ display: "block", margin: "10px 0" }}>{data.수주오류}</div>}

          <table className="dp-table" style={{ marginTop: 12 }}>
            <thead><tr>
              <th style={{ width: "28%" }}>사업</th>
              <th style={{ width: "12%" }}>필요 VMS·LCS</th>
              {칸들.map(k => <th key={k} style={{ width: "8%" }}>{k}</th>)}
              <th>판정</th>
            </tr></thead>
            <tbody>
              {data.사업별.map(r => {
                const 부족 = Object.entries(r.부족 || {});
                return (
                  <tr key={r.코드 || "none"} className={부족.length || !r.코드 ? "sr-short" : ""}>
                    <td className={r.코드 ? "" : "sr-owed"}>
                      {r.코드 && <span className="mono">{r.코드} </span>}{r.이름}
                    </td>
                    <td className="mono">
                      {r.필요 ? <>{r.필요.VMS} · {r.필요.LCS} <span className="dp-hint">{r.필요.출처}</span></> : "-"}
                    </td>
                    {칸들.map(k => (
                      <td key={k} className={"mono" + (r.발급[k] > (r.인쇄?.[k] || 0) ? " sr-owed" : "")}
                          title={`발급 ${r.발급[k] || 0} · 인쇄 ${r.인쇄?.[k] || 0}`}>
                        {r.발급[k] || ""}
                      </td>
                    ))}
                    <td className={"mono" + (부족.length ? " sr-owed" : "")}>
                      {!r.필요 ? <span className="muted">필요 수량 모름 (물량 줄·수주 없음)</span>
                        : 부족.length ? `${부족.map(([k, n]) => `${k} ${n}대분`).join(" · ")} 부족 (${r.모자란장수}장)`
                          : "맞음"}
                      {r.안찍음 ? <span className="dp-hint"> · {r.안찍음}장 안 찍음</span> : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="dp-hint" style={{ marginTop: 8 }}>
            필요 옆 글자는 어디서 읽었는지입니다 — <b>물량</b>: 바플 사업 물량 줄의 VCU 수량,
            <b> 수주</b>: 바플 수주서의 품명 '제어기' 줄. 새 사업은 바플 발주계획에 물량 줄만 넣으면 여기 나옵니다.
            숫자 칸은 발급 장수이고, 아직 프린터로 안 찍은 게 있으면 빨갛게 보입니다(마우스를 올리면 인쇄 장수).
            제품군 코드는 명의마다 제각각이라(어우리는 LCS·VMS 둘 다 'MCU') MCU·VCU 는 제품군으로,
            VMS·LCS 는 모델명으로 가릅니다. 사업 미지정 블록은 발급 이력에서 사업을 지정하면 해당 줄로 옮겨 갑니다
          </div>
        </>
      )}
    </div>
  );
}
