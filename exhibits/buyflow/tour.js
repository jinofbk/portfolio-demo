// 바이플로우 튜토리얼 단계 — 공통 띠(shell.js)의 museumTour 가 돌린다.
// 시나리오: 발주계획에서 확정 줄 → 발주서 한 번에 → 결재 → 흐름에서 입고
(function () {
  var APP = new URL("app/", document.currentScript.src).pathname;          // …/exhibits/buyflow/app/
  var here = function () { return ("/" + location.pathname.slice(APP.length)).replace(/^\/+/, "/"); };
  var q = function (s) { return document.querySelector(s); };
  var nav = function (p) { return '.side a.nav-item[href$="/app' + p + '"]'; };
  var awaiting = function () { var c = q('.status-tabs a[href*="status=awaiting"] .tab-count'); return here() === "/" && c ? +c.textContent : null; };
  var RECV = "bf-tour-received";
  var PHONE = matchMedia("(max-width: 760px), ((pointer: coarse) and (max-height: 500px))").matches;   // 앱의 폰 화면 기준과 같게
  // 흐름의 입고 폼을 실제로 보냈는지 (보낸 뒤 줄이 '안 온 것' 목록에서 빠지므로 화면 개수로는 못 잼)
  document.addEventListener("submit", function (e) {
    var f = e.target;
    if (f.matches && f.matches("form.flow-arrival") && (f.classList.contains("flow-partial") || (e.submitter && e.submitter.value === "yes"))) {
      try { localStorage.setItem(RECV, "1"); } catch (x) {}
    }
  }, true);

  museumTour({ steps: [
    { title: "울림음향 구매 담당이 되어 봅시다",
      text: "한울교회에 라인어레이 스피커를 설치하는 사업이 잡혔습니다. 견적이 확정된 장비를 주문하고, 결재를 받고, 물건이 들어온 것까지 처리해 봅니다. 화면은 실제로 쓰던 업무 앱 그대로이고, 데이터는 모두 가짜입니다.",
      next: "시작하기" },
    { title: "발주계획 열기",
      text: "사업마다 무엇을 몇 개, 어디서 살지 적어 두는 곳입니다. 메뉴의 '발주계획'을 누르세요.",
      target: nav("/plans"), go: APP + "plans", goLabel: "발주계획으로",
      done: function () { return /^\/plans(\/|$)/.test(here()) && here() !== "/plans/todo"; } },
    { title: "한울교회 사업 고르기",
      text: "목록에서 'PJ000003 한울교회 라인어레이 설치'를 누르세요.",
      target: 'tr[data-href$="/PJ000003"]', go: APP + "plans/PJ000003", goLabel: "한울교회 사업으로",
      done: function () { return here() === "/plans/PJ000003"; } },
    { title: "물량은 여기서 정합니다",
      text: "품목마다 수량·거래처·견적 상태가 한 줄씩 있습니다. 견적이 '확정'인 줄만 발주서가 됩니다. 수량이나 상태를 바꿔 봐도 됩니다. 칸을 고치면 바로 저장됩니다.",
      target: "#plan-table", go: APP + "plans/PJ000003", goLabel: "한울교회 사업으로" },
    { title: "확정된 줄을 한 번에 주문",
      text: "'확정 줄로 발주서 만들기'를 누르고 확인하세요. 확정된 줄이 거래처별로 묶여 발주서 여러 장이 한꺼번에 생깁니다.",
      target: 'form[action$="/PJ000003/orders"] button', go: APP + "plans/PJ000003", goLabel: "한울교회 사업으로",
      done: function () { var m = new URLSearchParams(location.search).get("msg") || ""; return /발주서 \d+건 만듦|만들 줄 없음/.test(m); } },
    { title: "결재 받으러 가기",
      text: "새 발주서는 '결재대기'로 들어갑니다. 메뉴의 '발주서'를 누르세요.",
      target: nav("/"), go: APP, goLabel: "발주서 목록으로",
      done: function () { return here() === "/"; } },
    { title: "결재대기만 보기",
      text: "위쪽 '결재대기' 탭을 누르세요. 방금 만든 발주서들이 보입니다.",
      target: '.status-tabs a[href*="status=awaiting"]', go: APP + "?status=awaiting", goLabel: "결재대기로",
      done: function () { return here() === "/" && /status=awaiting/.test(location.search); } },
    // 원래 앱의 폰 화면은 보기 전용(체크칸·일괄 결재 막대 없음) — 폰에선 설명만 하고 넘어간다
    PHONE ? { title: "결재는 PC 화면에서",
      text: "폰 화면은 들고 다니며 확인하는 용도라 결재 버튼이 없습니다. PC 화면에서는 여기서 전부 골라 '일괄 결재'를 한 번에 누릅니다. 결재 없이도 입고는 해 볼 수 있으니 다음으로 넘어가세요." }
    : { title: "한 번에 결재",
      text: "표 맨 위 체크칸으로 전부 고른 뒤, 아래 막대의 '✓ 일괄 결재'를 누르고 확인하세요. 원래는 부서장이 누르는 버튼입니다.",
      target: function () { var all = q("input.check-all"); return q(".row-check:checked") ? q("#bulk-approve") : all && all.closest("th"); },
      go: APP + "?status=awaiting", goLabel: "결재대기로",
      init: function () { return { n: awaiting() }; },
      done: function (m) { var c = awaiting(); return c !== null && (c === 0 || (m.n != null && c < m.n)); } },
    { title: "물건이 들어왔습니다",
      text: "며칠 뒤 장비가 도착했다고 칩시다. 메뉴의 '흐름'을 누르세요. 주문한 것이 지금 어디쯤인지 한눈에 보는 화면입니다.",
      target: nav("/flow"), go: APP + "flow?show=open", goLabel: "흐름으로",
      done: function () { return /^\/flow/.test(here()); } },
    { title: "입고 처리",
      text: "한울교회 줄을 눌러 펼친 뒤 '전량 입고'를 누르세요. 일부만 왔으면 '수량 입고'로 개수만 넣어도 됩니다. 줄이 안 보이면 맨 아래 '사업별로 전부 보기'를 누르세요.",
      target: function () {
        // 줄은 사업별 칸(section.flow-group) 아래 묶여 있어 사업 이름은 칸 제목에만 있다
        var rows = [].slice.call(document.querySelectorAll("details.flow-row")).filter(function (d) {
          var g = d.closest(".flow-group"), t = g && g.querySelector(".card-title");
          return /한울교회/.test(t ? t.textContent : d.textContent) && !d.querySelector(".flow-in");
        });
        var open = rows.filter(function (d) { return d.open; })[0];
        if (open) return open.querySelector('button[value="yes"]') || open;
        return rows[0] ? rows[0].querySelector("summary") : q(".flow-more a");
      },
      go: APP + "flow?show=open", goLabel: "사업별로 전부 보기",
      init: function () { try { localStorage.removeItem(RECV); } catch (x) {} return {}; },
      done: function () { try { return localStorage.getItem(RECV) === "1"; } catch (x) { return false; } } },
    { title: "구매 한 바퀴 끝 🎉",
      text: "계획 → 발주서 → 결재 → 입고까지 해 봤습니다. 대시보드·프로젝트·거래처·품목 화면도 둘러보세요. 띠의 '처음으로'는 데이터를 처음 상태로 돌리고, '사용법'은 이 안내를 다시 엽니다.",
      next: "끝내기" }
  ] });
})();
