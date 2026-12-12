// KC 시리얼 · KC 시리얼 페이지 — 머리 요약 + 탭 전환  (pages/serial.jsx 19~59행에서 그대로 옮김, 2026-10-04)
import { useCallback, useEffect, useState } from "react";
import { api } from "../../lib/api.js";
import { SerialIssue } from "./issue.jsx";
import { SerialLabels } from "./labels.jsx";
import { SerialRoute } from "./route.jsx";
import { SERIAL_ST } from "./shared.js";
import { SerialShips } from "./ships.jsx";
import { SerialUnits } from "./units.jsx";

export function SerialPage({ showToast, isAdmin }) {
  const [view, setView] = useState("issue");     // issue | units | ships | labels
  const [stats, setStats] = useState(null);
  const loadStats = useCallback(() => {
    api("/serials/stats").then(setStats).catch(e => showToast("불러오기 실패: " + e.message));
  }, []);
  useEffect(() => { loadStats(); }, [loadStats]);

  const by = (stats && stats.상태별) || {};
  return (
    <div className="serial-page">
      <div className="renewal-head">
        <h2>KC 시리얼</h2>
        <span className="summary">
          {SERIAL_ST.map(s => (
            <span key={s} className={"sum-chip sr-" + s}>{s} {by[s] || 0}</span>
          ))}
          <span className="dp-hint" style={{ marginLeft: 8 }}>
            발급 가능 라벨 {stats ? stats.발급가능라벨 : "—"}종
            {stats ? ` · 타사 명의 ${stats.타사수}곳` : ""} · 형식 명의-제품군-YY-00000
          </span>
        </span>
      </div>

      <div className="corp-tabs" style={{ marginBottom: 14 }}>
        <button className={view === "issue" ? "active" : ""} onClick={() => setView("issue")}>발급</button>
        <button className={view === "units" ? "active" : ""} onClick={() => setView("units")}>개체</button>
        <button className={view === "ships" ? "active" : ""} onClick={() => setView("ships")}>출고</button>
        <button className={view === "labels" ? "active" : ""} onClick={() => setView("labels")}>라벨 서식</button>
        <button className={view === "route" ? "active" : ""} onClick={() => setView("route")}>사업 대조</button>
      </div>

      {view === "issue" && <SerialIssue showToast={showToast} isAdmin={isAdmin} onChanged={loadStats} />}
      {view === "units" && <SerialUnits showToast={showToast} isAdmin={isAdmin} onChanged={loadStats} />}
      {view === "ships" && <SerialShips showToast={showToast} isAdmin={isAdmin} onChanged={loadStats} />}
      {view === "labels" && <SerialLabels showToast={showToast} isAdmin={isAdmin} onChanged={loadStats} />}
      {view === "route" && <SerialRoute showToast={showToast} />}
    </div>
  );
}
