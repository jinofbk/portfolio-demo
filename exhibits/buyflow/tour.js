// 바이플로우 튜토리얼 미션 — 공통 띠(shell.js)의 museumTour 가 돌린다.
// 미션마다 3~5단계 + 끝 안내. 모달은 iframe(#edit-frame, 그 안에 또 iframe)이라 frame 안까지 찾는다.
(function () {
  var APP = new URL("app/", document.currentScript.src).pathname;          // …/exhibits/buyflow/app/
  var here = function () { return ("/" + location.pathname.slice(APP.length)).replace(/^\/+/, "/"); };
  var q = function (s) { return document.querySelector(s); };
  var nav = function (p) { return '.side a.nav-item[href$="/app' + p + '"]'; };
  var count = function (s) { var c = q(s); return c ? +c.textContent : null; };
  var awaiting = function () { return here() === "/" ? count('.status-tabs a[href*="status=awaiting"] .tab-count') : null; };
  var RECV = "bf-tour-received", DEL = "bf-tour-deleted";
  var PHONE = matchMedia("(max-width: 760px), ((pointer: coarse) and (max-height: 500px))").matches;   // 앱의 폰 화면 기준과 같게

  // 열린 모달 iframe 문서들 (안쪽 것이 뒤에)
  function docs(d, out) {
    out.push(d);
    [].forEach.call(d.querySelectorAll("iframe"), function (f) { try { if (f.contentDocument) docs(f.contentDocument, out); } catch (e) {} });
    return out;
  }
  // 안쪽 frame 부터 찾아 크기가 있는 첫 요소
  function fq(s) {
    var ds = docs(document, []);
    for (var k = ds.length - 1; k >= 0; k--) {
      var els = ds[k].querySelectorAll(s);
      for (var j = 0; j < els.length; j++) {
        if (els[j].closest(".mt-card")) continue;   // 카드 자신의 '가기' 단추는 빼고
        var r = els[j].getBoundingClientRect(); if (r.width || r.height) return els[j];
      }
    }
    return null;
  }
  var editUrl = function () { var f = q("#edit-frame"); try { return f && f.contentWindow.location.href || ""; } catch (e) { return ""; } };

  // 흐름의 입고 폼을 실제로 보냈는지 (보낸 뒤 줄이 '안 온 것' 목록에서 빠지므로 화면 개수로는 못 잼)
  document.addEventListener("submit", function (e) {
    var f = e.target;
    if (f.matches && f.matches("form.flow-arrival") && (f.classList.contains("flow-partial") || (e.submitter && e.submitter.value === "yes"))) {
      try { localStorage.setItem(RECV, "1"); } catch (x) {}
    }
  }, true);
  // '선택 삭제'를 눌렀을 때 줄 수를 적어 둔다 — 5초 뒤 목록이 다시 뜨며 줄이 줄면 지운 것. '되돌리기'를 누르면 지움
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("#bulk-delete, .toast-undo");
    if (!t) return;
    try {
      if (t.id === "bulk-delete" && q(".row-check:checked")) localStorage.setItem(DEL, String(document.querySelectorAll(".row-check").length));
      else if (t.classList.contains("toast-undo")) localStorage.removeItem(DEL);
    } catch (x) {}
  }, true);

  var planSteps = [
    { title: "발주계획 열기",
      text: "사업마다 무엇을 몇 개, 어디서 살지 적어 두는 곳입니다. 메뉴의 '발주계획'을 누르세요.",
      target: nav("/plans"), go: APP + "plans", goLabel: "발주계획으로",
      done: function () { return /^\/plans(\/|$)/.test(here()) && here() !== "/plans/todo"; } },
    { title: "한울교회 사업 고르기",
      text: "목록에서 'PJ000003 한울교회 라인어레이 설치'를 누르세요. 품목마다 수량·거래처·견적 상태가 한 줄씩 있습니다.",
      target: 'tr[data-href$="/PJ000003"]', go: APP + "plans/PJ000003", goLabel: "한울교회 사업으로",
      done: function () { return here() === "/plans/PJ000003"; } }
  ];

  museumTour({
    intro: { title: "울림음향 구매 담당이 되어 봅시다",
      text: "실제로 쓰던 업무 앱 그대로이고, 데이터는 모두 가짜입니다. 해 볼 일을 하나 고르세요. 미션마다 3~5단계입니다." },
    tours: [
      { id: "order", title: "발주 흐름", desc: "견적이 확정된 장비로 발주서를 만들고, 한 번에 결재합니다.",
        steps: planSteps.concat([
          { title: "확정된 줄을 한 번에 주문",
            text: "견적이 '확정'인 줄만 발주서가 됩니다. '확정 줄로 발주서 만들기'를 누르고 확인하세요. 거래처별로 묶여 발주서 여러 장이 한꺼번에 생깁니다.",
            target: 'form[action$="/PJ000003/orders"] button', go: APP + "plans/PJ000003", goLabel: "한울교회 사업으로",
            done: function () { var m = new URLSearchParams(location.search).get("msg") || ""; return /발주서 \d+건 만듦|만들 줄 없음/.test(m); } },
          { title: "결재대기만 보기",
            text: "새 발주서는 '결재대기'로 들어갑니다. 메뉴의 '발주서'를 누른 다음, 위쪽 '결재대기' 탭을 누르세요.",
            target: function () { return here() === "/" ? q('.status-tabs a[href*="status=awaiting"]') : q(nav("/")); },
            go: APP + "?status=awaiting", goLabel: "결재대기로",
            done: function () { return here() === "/" && /status=awaiting/.test(location.search); } },
          // 원래 앱의 폰 화면은 보기 전용(체크칸·일괄 결재 막대 없음) — 폰에선 설명만
          PHONE ? { title: "결재는 PC 화면에서",
            text: "폰 화면은 들고 다니며 확인하는 용도라 결재 버튼이 없습니다. PC 화면에서는 여기서 전부 골라 '일괄 결재'를 한 번에 누릅니다." }
          : { title: "한 번에 결재",
            text: "표 맨 위 체크칸으로 전부 고른 뒤, 아래 막대의 '✓ 일괄 결재'를 누르고 확인하세요. 원래는 부서장이 누르는 버튼입니다.",
            target: function () { var all = q("input.check-all"); return q(".row-check:checked") ? q("#bulk-approve") : all && all.closest("th"); },
            go: APP + "?status=awaiting", goLabel: "결재대기로",
            init: function () { return { n: awaiting() }; },
            done: function (m) { var c = awaiting(); return c !== null && (c === 0 || (m.n != null && c < m.n)); } },
          { title: "발주 흐름 끝 🎉",
            text: "계획 → 발주서 → 결재까지 해 봤습니다. 결재된 발주서는 '구매서·대금' 미션에서 구매서로 옮길 수 있고, 물건이 들어온 처리는 '입출고·재고' 미션에 있습니다." }
        ]) },

      { id: "purchase", title: "구매서 만들고 대금 기록", desc: "결재된 발주서를 불러와 구매서를 만들고, 선금을 기록합니다.",
        steps: [
          { title: "구매서 목록 열기",
            text: "구매서는 실제로 산 기록입니다. 세금계산서·대금 지급이 여기에 붙습니다. 메뉴의 '구매서'를 누르세요.",
            target: nav("/purchases"), go: APP + "purchases", goLabel: "구매서로",
            done: function () { return here() === "/purchases"; } },
          { title: "발주서에서 불러오기",
            text: "'+ 새 구매서'를 누르고, 열린 창 아래쪽 '발주에서 불러오기'를 누르세요. 품목을 다시 칠 필요가 없습니다.",
            target: function () { return fq("#open-pick-order") || q('a.modal-link[href$="/app/purchases/new"]'); },
            go: APP + "purchases", goLabel: "구매서로",
            done: function () { return !!fq("tr.pick-row"); } },
          { title: "발주서 고르기",
            text: "아직 구매서가 없는 발주서 목록입니다. 아무 줄이나 '선택'을 누르세요. 거래처·품목·단가가 그대로 채워집니다.",
            target: function () { return fq("tr.pick-row .pick-btn"); },
            done: function () { return /from_order=/.test(editUrl()); } },
          { title: "구매서 저장",
            text: "채워진 내용을 확인하고 맨 아래 '구매서 생성'을 누르세요.",
            target: function () { return fq(".foot-actions button[type=submit]"); },
            init: function () { return { n: count('.status-tabs a[href*="status=all"] .tab-count') }; },
            done: function (m) { var c = count('.status-tabs a[href*="status=all"] .tab-count'); return c !== null && m.n != null && c > m.n && !q("#edit-modal.open, #edit-modal[open]"); } },
          { title: "선금 기록",
            text: "맨 위 새 구매서 번호를 눌러 열고, 아래 '지불 기록'에 금액을 넣은 다음 '지불 추가'를 누르세요. 나눠 내도 됩니다." +
              (PHONE ? " 폰에서는 구매서가 보기 화면으로 열리니 '수정'을 한 번 더 누르세요." : ""),
            target: function () {
              var a = fq("#pay-amount");
              if (a) return a.value.trim() ? fq("#pay-add") : a;
              // 목록이면 맨 위 줄, 폰의 보기 화면이면 '수정' 단추 (둘 다 …/edit 로 간다)
              return q("table tbody tr a.row-link") || q('.page-head a[href$="/edit"], a.btn[href$="/edit"]');
            },
            go: APP + "purchases", goLabel: "구매서로",
            done: function () {
              // 이미 지불 기록이 있는 구매서를 열었을 수도 있다 — 처음 본 줄 수보다 늘었을 때만
              var list = fq("#pay-list"); if (!list || /불러오는 중/.test(list.textContent)) return false;
              var n = list.querySelectorAll("tr:not(:has(td.empty))").length;
              if (list.__mt0 == null) list.__mt0 = n;
              return n > list.__mt0;
            } },
          { title: "구매서·대금 끝 🎉",
            text: "발주서 → 구매서 → 지불 기록까지 해 봤습니다. 지불 누계가 총액에 닿으면 구매서 상태가 저절로 '정산'으로 바뀝니다." }
        ] },

      { id: "stock", title: "입출고·재고 확인", desc: "도착한 물건을 입고 처리하고, 입출고 기록과 재고에 반영된 것을 봅니다.",
        steps: [
          { title: "물건이 들어왔습니다",
            text: "장비가 도착했다고 칩시다. 메뉴의 '흐름'을 누르세요. 주문한 것이 지금 어디쯤인지 한눈에 보는 화면입니다.",
            target: nav("/flow"), go: APP + "flow?show=open", goLabel: "흐름으로",
            done: function () { return /^\/flow/.test(here()); } },
          { title: "입고 처리",
            text: "아직 안 온 줄 하나를 눌러 펼친 뒤 '전량 입고'를 누르세요. 일부만 왔으면 '수량 입고'로 개수만 넣어도 됩니다. 줄이 안 보이면 맨 아래 '사업별로 전부 보기'를 누르세요.",
            target: function () {
              var rows = [].slice.call(document.querySelectorAll("details.flow-row")).filter(function (d) { return !d.querySelector(".flow-in"); });
              var open = rows.filter(function (d) { return d.open; })[0];
              if (open) return open.querySelector('button[value="yes"]') || open;
              return rows[0] ? rows[0].querySelector("summary") : q(".flow-more a");
            },
            go: APP + "flow?show=open", goLabel: "사업별로 전부 보기",
            init: function () { try { localStorage.removeItem(RECV); } catch (x) {} return {}; },
            done: function () { try { return localStorage.getItem(RECV) === "1"; } catch (x) { return false; } } },
          { title: "입출고 기록",
            text: "메뉴의 '입출고'를 누르세요. 방금 입고한 것이 맨 위에 입고 전표로 남아 있습니다.",
            target: nav("/stock-moves"), go: APP + "stock-moves", goLabel: "입출고로",
            done: function () { return here() === "/stock-moves"; } },
          { title: "재고 현황",
            text: "입고 전표가 쌓이면 품목별 재고가 저절로 계산됩니다. 메뉴의 '현황·재고' 묶음을 펼쳐 '재고 현황'을 누르세요.",
            target: function () {   // 묶음이 접혀 있으면 묶음 제목부터
              var a = q(nav("/stock")), g = a && a.closest("details");
              return g && !g.open ? g.querySelector("summary") : a;
            },
            go: APP + "stock", goLabel: "재고 현황으로",
            done: function () { return here() === "/stock"; } },
          { title: "들어온 것 − 나간 것 = 남은 것",
            text: "품목마다 입고 합격·불합격·반품·출고가 따로 잡히고, 맨 오른쪽이 지금 창고에 남은 수량입니다.",
            target: ".list-table", go: APP + "stock", goLabel: "재고 현황으로" },
          { title: "입출고·재고 끝 🎉",
            text: "입고 처리 → 입출고 기록 → 재고까지 이어지는 걸 봤습니다. 손으로 재고 표를 따로 고칠 일이 없습니다." }
        ] },

      { id: "rfq", title: "견적요청 메일 초안", desc: "아직 거래처에 묻지 않은 품목으로 견적요청 메일 본문을 만듭니다.",
        steps: planSteps.concat([
          { title: "견적요청 초안 열기",
            text: (PHONE ? "PC 화면 위쪽의 '견적요청 메일 초안' 단추가 폰에는 없으니, 아래 '견적요청 초안으로'를 누르세요."
                         : "위쪽 '견적요청 메일 초안'을 누르세요.") + " 아직 발주 전이고 견적을 받아야 하는 줄만 모입니다.",
            target: function () { return fq('a[href$="/PJ000003/rfq"]'); }, go: APP + "plans/PJ000003/rfq", goLabel: "견적요청 초안으로",
            done: function () { return here() === "/plans/PJ000003/rfq"; } },
          { title: "거래처별 본문",
            text: "거래처마다 품목 줄이 채워진 메일 본문이 생깁니다. 고쳐 써도 되고, '복사'나 '메일 앱으로'로 바로 보낼 수 있습니다.",
            target: "section.card.rfq .rfq-body", go: APP + "plans/PJ000003/rfq", goLabel: "견적요청 초안으로" },
          { title: "보냈다고 표시",
            text: "메일을 보냈다고 치고 '보냈음 → 견적요청'을 누르세요. 고른 줄의 상태가 '견적요청'으로 바뀌어 발주계획에서도 보입니다.",
            target: "section.card.rfq .rfq-sent", go: APP + "plans/PJ000003/rfq", goLabel: "견적요청 초안으로",
            done: function () { return [].some.call(document.querySelectorAll(".rfq-note"), function (n) { return /견적요청'으로 바꿈/.test(n.textContent); }); } },
          { title: "견적요청 끝 🎉",
            text: "품목 줄 → 메일 본문 → 상태 표시까지 해 봤습니다. 견적이 오면 발주계획에서 '확정'으로 바꾸고 '발주 흐름' 미션처럼 발주서를 만듭니다." }
        ]) },

      // 폰 목록엔 체크 칸이 없어 PC 에서만
      PHONE ? null : { id: "trash", title: "지운 발주서 되살리기", desc: "발주서를 하나 지워 보고, '지운 전표'에서 그대로 되살립니다.",
        steps: [
          { title: "발주서 하나 지우기",
            text: "발주서 목록에서 아무 줄이나 맨 앞 칸을 체크하고 아래 '선택 삭제'를 누르세요. 5초 동안 '되돌리기'가 뜨는데, 이번엔 그냥 두면 목록에서 빠집니다.",
            target: function () { return q(".row-check:checked") ? q("#bulk-delete") : q(".row-check"); },
            go: APP, goLabel: "발주서 목록으로",
            init: function () { try { localStorage.removeItem(DEL); } catch (x) {} return {}; },
            done: function () { var n = +(localStorage.getItem(DEL) || 0); return here() === "/" && n > 0 && document.querySelectorAll(".row-check").length < n; } },
          { title: "지운 전표 열기",
            text: "지운 전표는 바로 없어지지 않고 따로 모입니다. 메뉴 아래쪽 '기준 정보' 묶음을 펼쳐 '지운 전표'를 누르세요.",
            target: function () {
              var a = q(nav("/trash")), g = a && a.closest("details");
              return g && !g.open ? g.querySelector("summary") : a;
            },
            go: APP + "trash", goLabel: "지운 전표로",
            done: function () { return here() === "/trash"; } },
          { title: "되살리기",
            text: "맨 위 줄이 방금 지운 발주서입니다. 누가 언제 지웠는지도 같이 적혀 있습니다. '되살리기'를 누르세요.",
            target: "form[action*='/restore'] button", go: APP + "trash", goLabel: "지운 전표로",
            done: function () { return /^\/orders\/\d+$/.test(here()); } },
          { title: "그대로 돌아왔습니다",
            text: "품목·금액·진행 이력이 지우기 전 그대로입니다. 지우고 되살린 기록은 '활동 로그'에도 남습니다.",
            target: ".page-head" },
          { title: "되살리기 끝 🎉",
            text: "지우기 → 지운 전표 → 되살리기까지 해 봤습니다. 잘못 지워도 '정말 지울까요?'를 매번 묻는 대신 되돌릴 길을 둡니다." }
        ] },

      { id: "project", title: "프로젝트 한 건 챙기기", desc: "현장 하나에 필요한 물건 중 아직 안 산 것과 들어올 날짜를 봅니다.",
        steps: [
          { title: "프로젝트 열기",
            text: "현장(프로젝트)마다 살 것이 수십 줄입니다. 메뉴의 '프로젝트'를 누르세요. 줄마다 입고가 얼마나 끝났는지 막대로 보입니다.",
            target: nav("/projects"), go: APP + "projects", goLabel: "프로젝트로",
            done: function () { return here() === "/projects"; } },
          { title: "가람시 문화회관 고르기",
            text: "'가람시 문화회관 음향 개보수'를 누르세요.",
            target: 'a.row-link[href$="/projects/PJ000001"]', go: APP + "projects/PJ000001", goLabel: "가람시 문화회관으로",
            done: function () { return here() === "/projects/PJ000001" || /\/projects\/PJ000001/.test(editUrl()); } },   // PC 는 모달로 열린다
          { title: "남은 것만 보기",
            text: "필요한 물건마다 발주·입고 수량이 있습니다. 위의 '남은 것'을 누르면 아직 발주도 안 한 줄만 남습니다.",
            target: function () { return fq('.pv-filter a[data-pv="left"]'); }, go: APP + "projects/PJ000001", goLabel: "가람시 문화회관으로",
            done: function () { return !!fq('.pv-filter a[data-pv="left"].is-active'); } },
          { title: "언제 들어오나",
            text: "아래 발주서 목록에 거래처·금액·납기·상태가 있습니다. '부분입고'는 일부만 왔다는 뜻이고, 품목 아래 작은 글씨가 들어온 날짜와 개수입니다.",
            target: function () { return fq(".project-view section.card + section.card" + (PHONE ? " .section-head" : "")); },   // 폰은 표가 모달보다 길어 머리만
            go: APP + "projects/PJ000001", goLabel: "가람시 문화회관으로" },
          { title: "프로젝트 끝 🎉",
            text: "남은 것 → 발주한 것의 납기까지 한 화면에서 봤습니다. 계정 없는 현장 동료에게는 메뉴의 '입고 현황' 주소를 넘기면 금액 없이 같은 진행을 봅니다." }
        ] }
    ].filter(Boolean)
  });
})();
