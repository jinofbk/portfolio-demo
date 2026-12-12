/* 데스크톱 홈 — 시안 "Equipment Desktop" 의 HOME.
 *
 * 앱을 열었을 때 처음 보는 화면이 목록이면, 사용자는 매번 "그래서 오늘 뭘
 * 해야 하지"를 스스로 찾아야 한다. 홈은 그 답을 먼저 내민다.
 *
 *   위    — 숫자 타일 여섯. 누르면 그 조건이 걸린 목록으로 간다.
 *   왼쪽  — 조치 필요(만료 · D-90 이내) 상위 몇 건. 잔여일 순.
 *   오른쪽 — 직생 갱신 진행(막대) + 최근 변경.
 *
 * 홈은 자기 데이터를 따로 부른다. App 의 `items` 는 사용자가 걸어 둔 필터를
 * 그대로 받으므로, '임박만 보기'가 켜진 채로 홈에 오면 숫자가 거짓말을 한다.
 */
import React, { useEffect, useMemo, useState } from "react";
import { api, errText } from "../lib/api.js";
import { fmtDate, fmtRemain } from "../lib/format.js";

const 상태색 = {
  "만료": "var(--st-만료)", "임박(D-30)": "var(--st-임박)",
  "주의(D-90)": "var(--st-주의)", "유효": "var(--st-유효)",
  "상시유효": "var(--st-상시)", "미정": "var(--st-미정)",
};

/* 직생 카드 한 장의 숫자 — 모바일 화면과 같은 셈법을 쓴다.
   두 화면이 다른 식으로 세면 같은 품목이 화면마다 다른 숫자로 보인다 */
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

export function DeskHome({ stats, jikList, onOpen, onGo, onPickStatus }) {
  const [urgent, setUrgent] = useState(null);
  const [hist, setHist] = useState([]);
  const [bak, setBak] = useState(null);
  const [gosi, setGosi] = useState(null);
  const [jikCorp, setJikCorp] = useState("일산");
  const [실패, set실패] = useState({});
  const 실패표시 = (k) => (e) => set실패(p => ({ ...p, [k]: errText(e) }));

  useEffect(() => {
    // 잔여일 오름차순으로 앞쪽만 — 만료·임박은 어차피 목록 맨 앞에 몰려 있다
    api("/equipments?sort=잔여일&order=asc&limit=60")
      .then(d => setUrgent((d.items || []).filter(x => x.잔여일 != null && x.잔여일 <= 90)))
      .catch(실패표시("urgent"));
    api("/audit?limit=6").then(d => setHist(d.items || [])).catch(실패표시("hist"));
    // 백업은 조용히 실패하는 게 제일 무섭다 — 밀렸으면 홈에서 바로 말해 준다
    api("/backup/status").then(setBak).catch(실패표시("bak"));
    // 고시가 개정되면 필요설비가 통째로 달라진다 — 갱신 신청서를 다 쓴 뒤에
    // 알게 되면 늦으므로 홈에서 먼저 말한다
    api("/gosi/status").then(setGosi).catch(실패표시("gosi"));
  }, [stats]);   // 홈에서 연 설비를 저장하면 stats 가 새로 오므로 그때 '조치 필요'도 다시 받는다 (빈 배열이면 옛 목록이 남았다)

  // 타일은 **실물 설비 기준**이다. 전체를 세면 만료일이 아예 없는 특허 29·ISO 5 가
  // '미정' 으로 잡혀 47 이 되고, 홈에서 그 숫자를 보면 "손볼 게 47건" 으로 읽힌다.
  // 인증·지식재산은 자기 메뉴에서 자기 숫자를 본다.
  const by = stats?.by_갈래상태?.["설비"] || stats?.by_status || {};
  const jik미보유 = useMemo(
    () => jikList.reduce((a, j) => a + (j.summary?.미보유 || 0), 0), [jikList]);
  const jikD90 = useMemo(
    () => jikList.filter(j => j.잔여일 != null && j.잔여일 <= 90).length, [jikList]);

  const 타일 = [
    { k: "만료", label: "만료", n: by["만료"] || 0, hint: "지금 교정·갱신 필요",
      color: "var(--st-만료)", bg: "var(--st-만료-bg)", go: () => onPickStatus("만료") },
    { k: "임박", label: "임박 D-30", n: by["임박(D-30)"] || 0, hint: "이번 달 안에",
      color: "var(--st-임박)", bg: "var(--st-임박-bg)", go: () => onPickStatus("임박(D-30)") },
    { k: "주의", label: "주의 D-90", n: by["주의(D-90)"] || 0, hint: "분기 안에",
      color: "var(--st-주의)", bg: "var(--st-주의-bg)", go: () => onPickStatus("주의(D-90)") },
    { k: "유효", label: "유효", n: by["유효"] || 0, hint: "당장 손댈 것 없음",
      color: "var(--st-유효)", bg: "var(--st-유효-bg)", go: () => onPickStatus("유효") },
    { k: "jik", label: "직접생산 갱신 D-90", n: jikD90, hint: "분기 안에 갱신할 품목",
      color: "var(--ty-직생확인)", bg: "var(--ty-직생확인-bg)", go: () => onGo("jiksaeng") },
    { k: "miss", label: "미보유 설비", n: jik미보유, hint: "고시 필요설비 중 없는 것",
      color: "var(--st-만료)", bg: "var(--surface)", go: () => onGo("jiksaeng") },
  ];

  const 직생 = jikList.filter(j => j.법인 === jikCorp)
    .sort((a, b) => (a.잔여일 ?? 9e9) - (b.잔여일 ?? 9e9)).slice(0, 5);

  const 백업지남 = bak?.지난시간 == null ? null
    : bak.지난시간 < 24 ? `${Math.round(bak.지난시간)}시간 전`
    : `${Math.floor(bak.지난시간 / 24)}일 전`;

  return (
    <div className="dk-scroll dk-home">
      {gosi?.경고 && (
        <div className={"dkh-warn" + (gosi.개정됨 ? "" : " soft")}>
          <b>{gosi.개정됨 ? "직접생산 고시가 개정됐습니다" : "고시 개정 확인이 멈춰 있습니다"}</b>
          <span>
            {gosi.개정됨
              ? `우리 데이터는 제${gosi.우리판본}호 기준인데 현행은 제${gosi.최신판본}호`
                + `(시행 ${gosi.최신시행})입니다 — 필요설비가 달라졌을 수 있으니 다시 파싱해야 합니다`
              : `마지막 확인 ${gosi.지난일}일 전 · scripts/gosi_watch.py 를 확인하세요`}
            {gosi.링크 && <> · <a href={gosi.링크} target="_blank" rel="noreferrer">고시 원문 보기</a></>}
          </span>
        </div>
      )}

      {bak?.경고 && (
        <div className="dkh-warn">
          <b>백업이 멈춰 있습니다</b>
          <span>
            {bak.성공 === false ? `마지막 시도 실패 — ${bak.사유 || "원인 미상"}`
              : 백업지남 ? `마지막 백업 ${백업지남} (하루 두 번 도는 일정입니다)`
              : "백업 기록이 없습니다"}
            {" · 서버 PC 작업 스케줄러의 'seolbi-backup' 작업을 확인하세요"}
          </span>
        </div>
      )}

      {실패.gosi && (
        <div className="dkh-warn soft"><b>고시 개정 여부를 확인하지 못했습니다</b><span>{실패.gosi}</span></div>
      )}
      {실패.bak && (
        <div className="dkh-warn soft"><b>백업 상태를 확인하지 못했습니다</b><span>{실패.bak}</span></div>
      )}

      <div className="dkh-scope">
        검사·생산설비 <b className="mono">{stats?.갈래?.["설비"] ?? 0}</b>대 기준
        <span>인증 {stats?.갈래?.["인증"] ?? 0} · 지식재산 {stats?.갈래?.["지식재산"] ?? 0} 은 각 메뉴에서</span>
      </div>

      <div className="dkh-tiles">
        {타일.map(t => (
          <button key={t.k} className="dkh-tile" style={{ background: t.bg }} onClick={t.go}>
            <div className="dkh-tl">{t.label}</div>
            <div className="dkh-tn mono" style={{ color: t.color }}>{t.n}</div>
            <div className="dkh-th">{t.hint}</div>
          </button>
        ))}
      </div>

      <div className="dkh-cols">
        <div className="dkh-card">
          <div className="dkh-card-h">
            <div className="dkh-card-t">조치 필요 <span>만료 · D-90 이내</span></div>
            <button className="dkh-more" onClick={() => onPickStatus("만료")}>목록에서 보기 →</button>
          </div>
          <div className="dkh-urow head">
            <span>잔여</span><span>설비</span><span>관리번호</span><span>법인</span><span>만료일</span>
          </div>
          {urgent === null && <div className="dkh-empty">{실패.urgent ? `불러오기 실패: ${실패.urgent}` : "불러오는 중…"}</div>}
          {urgent?.length === 0 && <div className="dkh-empty">D-90 이내 항목이 없습니다</div>}
          {(urgent || []).slice(0, 10).map(it => (
            <button className="dkh-urow" key={it.id} onClick={() => onOpen(it.id)}>
              <span className="mono b" style={{ color: 상태색[it.상태] }}>{fmtRemain(it.잔여일)}</span>
              <span className="dkh-un">
                <i data-type={it.유형} />
                <b>{it.대상명}</b>
              </span>
              <span className="mono dim">{it.관리번호 || "—"}</span>
              <span className="dim">{it.법인}</span>
              <span className="mono dim">{fmtDate(it.만료일)}</span>
            </button>
          ))}
        </div>

        <div className="dkh-side">
          <div className="dkh-ink">
            <div className="dkh-ink-h">
              <div className="dkh-ink-t">직접생산 갱신 진행</div>
              <div className="dkj-seg">
                {["일산", "파주"].map(c => (
                  <button key={c} className={jikCorp === c ? "on" : ""}
                          onClick={() => setJikCorp(c)}>{c}</button>
                ))}
              </div>
              <button className="dkh-ink-more" onClick={() => onGo("jiksaeng")}>직접생산 현황 →</button>
            </div>
            <div className="dkh-ink-list">
              {직생.length === 0 && <div className="dkh-ink-empty">{jikCorp} 직접생산확인이 없습니다</div>}
              {직생.map(j => {
                const c = 셈(j);
                return (
                  <button key={j.id} className="dkh-jik" onClick={() => onGo("jiksaeng", j.id)}>
                    <div className="dkh-jik-r">
                      <span>{j.대상명}</span>
                      <span className="mono" style={{ color: 상태색[j.상태] }}>{fmtRemain(j.잔여일)}</span>
                    </div>
                    <div className="dkh-jik-bar">
                      <span className="have" style={{ width: c.폭(c.보유) }} />
                      <span className="recal" style={{ width: c.폭(c.재교정) }} />
                      <span className="miss" style={{ width: c.폭(c.미보유) }} />
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="dkh-legend">
              <span><i className="have" />보유</span>
              <span><i className="recal" />재교정</span>
              <span><i className="miss" />미보유</span>
            </div>
          </div>

          <div className="dkh-card">
            <div className="dkh-card-h">
              <div className="dkh-card-t">최근 변경</div>
              <button className="dkh-more" onClick={() => onGo("history")}>이력 →</button>
            </div>
            {hist.length === 0 && <div className="dkh-empty">{실패.hist ? `불러오기 실패: ${실패.hist}` : "기록이 없습니다"}</div>}
            {hist.map(h => (
              <button className="dkh-hrow" key={h.id}
                      onClick={() => h.equipment_id ? onOpen(h.equipment_id) : onGo("history")}>
                <span className="mono dim">{(h.changed_at || "").slice(5, 16)}</span>
                <span className="dkh-hw"><b>{h.changed_by || "—"}</b> · {h.대상}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
