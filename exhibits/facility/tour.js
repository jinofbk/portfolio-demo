// 설비관리 튜토리얼 미션 — 공통 띠(shell.js)의 museumTour 가 돌린다.
// 한 페이지 앱이라 주소가 안 바뀐다: 지금 화면은 켜진 메뉴(.dk-navi.on)와 열린 상세(.modal)로 판단한다.
(function () {
  var q = function (s) { return document.querySelector(s); };
  var navi = function (label) { return [].slice.call(document.querySelectorAll(".dk-navi")).filter(function (b) { return b.textContent.trim().indexOf(label) === 0; })[0]; };
  var on = function (label) { var b = q(".dk-navi.on"); return !!b && b.textContent.trim().indexOf(label) === 0; };
  var goNav = function (label) { return function () { var m = q(".modal-close"); if (m) m.click(); var b = navi(label); if (b) b.click(); }; };
  var SAVED = "fac-tour-saved", CHIP = "fac-tour-chip";
  // 상세의 [저장]을 실제로 눌렀는지 (저장하면 상세가 바로 닫혀서 화면만으로는 저장/닫기를 못 가른다), 비교 칩을 직접 눌렀는지
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".modal-actions .btn.primary");
    if (b && !b.disabled) try { sessionStorage.setItem(SAVED, "1"); } catch (x) {}
    if (e.target.closest && e.target.closest(".dkc-chip, .dkc-link")) try { sessionStorage.setItem(CHIP, "1"); } catch (x) {}
  }, true);
  var flag = function (k) { try { return sessionStorage.getItem(k) === "1"; } catch (x) { return false; } };
  var clear = function (k) { return function () { try { sessionStorage.removeItem(k); } catch (x) {} return {}; }; };
  var PHONE = matchMedia("(max-width: 760px), ((pointer: coarse) and (max-height: 500px))").matches;   // 앱의 MOBILE_Q 와 같게
  var intro = { title: "울림음향 설비 담당이 되어 봅시다",
    text: "측정기·생산설비 수십 대의 교정 기한, 인증, 정부에 내는 직접생산확인 서류를 한곳에서 챙기는 앱입니다. 데이터는 모두 가짜입니다. 해 볼 일을 하나 고르세요." };

  if (PHONE) {   // 폰 화면은 현장에서 설비를 찾아보는 다른 화면 — 비교·재교정 차트가 없다
    museumTour({ intro: { title: intro.title, text: intro.text + " 설비 비교·재교정 일정 미션은 PC 화면에서 열립니다." }, tours: [
      { id: "phone", title: "폰 화면 둘러보기", desc: "현장에서 설비를 찾아보고 사진을 올리는 화면입니다.",
        steps: [
          { title: "곧 만료되는 것부터",
            text: "첫 화면에는 기한이 가까운 설비가 남은 날짜 순으로 나옵니다. 현장에서 QR 라벨을 찍어 바로 찾을 수도 있습니다.",
            target: function () { return [].filter.call(document.querySelectorAll(".mob-card"), function (c) { return /곧 만료/.test(c.textContent); })[0]; } },
          { title: "설비 상세 열기",
            text: "목록에서 아무 설비나 눌러 상세를 열어 보세요.",
            target: ".mob-row:not(.mob-row-past)",
            done: function () { return !!q(".mob-dt-sec-t"); } },
          { title: "한 화면에 다",
            text: "교정 기한, 인증, 직접생산에 쓰이는 품목, 사진이 한 화면에 있습니다. 현장에서 찍은 사진을 여기서 바로 올립니다.",
            target: ".mob-dt-sec-t" },
          { title: "PC 화면에서 더 많이",
            text: "기한 관리, 직접생산 설비 갖춤 현황, 설비 비교, 재교정 일정, 서류 모음은 PC 화면에 있습니다. PC로 열면 그 미션들이 목록에 나옵니다." }
        ] }
    ] });
    return;
  }

  museumTour({ intro: intro, tours: [
    { id: "expire", title: "만료 조치", desc: "기한 지난 설비를 찾아 새 만료일로 고치고, 목록에서 빠지는 것까지 봅니다.",
      steps: [
        { title: "오늘 손봐야 할 것",
          text: "홈에는 만료됐거나 90일 안에 만료되는 것만 위에서부터 보입니다. 숫자는 남은 날짜(지났으면 빨강)입니다.",
          target: ".dkh-card", go: goNav("홈"), goLabel: "홈으로" },
        { title: "기한 지난 설비 열기",
          text: "맨 위 줄을 눌러 상세를 여세요.",
          target: ".dkh-urow:not(.head)", go: goNav("홈"), goLabel: "홈으로",
          done: function () { return !!q(".modal .id-line"); } },
        { title: "새로 받았다고 칩시다",
          text: "교정이나 인증을 다시 받았다고 치고, '정보 / 편집'의 만료일 칸(오른쪽 날짜)을 1년 뒤 날짜로 바꾼 다음 맨 아래 '저장'을 누르세요.",
          target: function () {
            var save = q(".modal-actions .btn.primary");
            if (save && !save.disabled) return save;
            return document.querySelectorAll(".modal .form-grid input[type=date]")[1] || null;
          },
          init: clear(SAVED),
          done: function () { return flag(SAVED) && !q(".modal"); } },
        { title: "목록에서 빠졌습니다",
          text: "방금 고친 설비는 기한이 넉넉해져서 '조치 필요'에서 내려갔습니다. 바뀐 내용은 설비 상세의 '변경 이력'에도 남습니다.",
          target: ".dkh-card", go: goNav("홈"), goLabel: "홈으로" },
        { title: "만료 조치 끝 🎉",
          text: "기한 확인 → 설비 고치기 → 목록 반영까지 해 봤습니다. 설비 목록을 한 번 적어 두면 기한 알림과 서류가 거기서 나옵니다." }
      ] },

    { id: "compare", title: "직접생산 품목별 설비 비교", desc: "정부 조달 품목마다 갖춰야 할 설비를 보고, 품목끼리 겹치는 설비를 비교합니다.",
      steps: [
        { title: "직접생산 현황 열기",
          text: "정부 조달에 내는 직접생산확인은 품목마다 정해진 설비를 갖춰야 받습니다. 메뉴의 '직접생산 현황'을 누르세요.",
          target: function () { return navi("직접생산 현황"); }, go: goNav("직접생산 현황"), goLabel: "직접생산 현황으로",
          done: function () { return on("직접생산 현황"); } },
        { title: "품목마다 갖춤 막대",
          text: "품목마다 필요한 설비를 갖췄는지가 막대로 보입니다. 갖춘 것, 교정을 다시 받아야 하는 것, 없는 것이 나뉩니다.",
          target: ".dkj-list", go: goNav("직접생산 현황"), goLabel: "직접생산 현황으로" },
        { title: "설비 비교 열기",
          text: "여러 품목을 한꺼번에 놓고 보려면 메뉴의 '설비 비교'를 누르세요.",
          target: function () { return navi("설비 비교"); }, go: goNav("설비 비교"), goLabel: "설비 비교로",
          done: function () { return on("설비 비교"); } },
        { title: "비교할 품목 고르기",
          text: "처음엔 기한이 가까운 품목이 골라져 있습니다. 칩을 눌러 넣고 빼면서 두 개 이상 고르세요.",
          target: ".dkc-chips", go: goNav("설비 비교"), goLabel: "설비 비교로",
          init: clear(CHIP),
          done: function () { return flag(CHIP) && document.querySelectorAll(".dkc-chip.on").length >= 2; } },
        { title: "겹치는 설비 한눈에",
          text: "줄은 설비, 칸은 품목입니다. 한 설비를 여러 품목에 같이 쓸 수 있는지(겸용), 군이 달라 겹쳐 올리면 안 되는지(충돌)가 맨 위 한 줄로 나옵니다.",
          target: function () { return q(".dkc-verdict") || q(".dkc-table"); }, go: goNav("설비 비교"), goLabel: "설비 비교로" },
        { title: "설비 비교 끝 🎉",
          text: "품목별 갖춤 → 품목끼리 비교까지 봤습니다. 설비 목록을 고치면 이 표와 제출 서류의 설비 칸이 같이 바뀝니다." }
      ] },

    { id: "recal", title: "12개월 재교정 일정 보기", desc: "앞으로 1년 동안 어느 달에 어떤 설비의 교정이 끝나는지 달력으로 봅니다.",
      steps: [
        { title: "재교정 차트 열기",
          text: "측정기는 정해진 주기마다 다시 교정을 받아야 합니다. 메뉴의 '재교정 차트'를 누르세요.",
          target: function () { return navi("재교정 차트"); }, go: goNav("재교정 차트"), goLabel: "재교정 차트로",
          done: function () { return on("재교정 차트"); } },
        { title: "앞으로 12개월",
          text: "칸 하나가 한 달입니다. 점이 찍힌 달에 그 설비의 교정이 끝납니다. 색은 급한 정도(빨강 만료, 주황 30일 안)이고, 월 아래 작은 숫자는 그 달 대수입니다.",
          target: ".dkr2-row.head", go: goNav("재교정 차트"), goLabel: "재교정 차트로" },
        { title: "이미 지난 것",
          text: "교정이 벌써 끝난 설비는 달력에 자리가 없어 따로 접혀 있습니다. '이미 지남'을 눌러 펼쳐 보세요.",
          target: ".dkr2-past", go: goNav("재교정 차트"), goLabel: "재교정 차트로",
          done: function () { var b = q(".dkr2-past"); return !b || /접기/.test(b.textContent); } },
        { title: "설비 하나 열기",
          text: "아무 줄이나 누르면 그 설비 상세가 열립니다. 여기서 바로 새 만료일로 고칠 수 있습니다.",
          target: "button.dkr2-row:not(.head)", go: goNav("재교정 차트"), goLabel: "재교정 차트로",
          done: function () { return !!q(".modal .id-line"); } },
        { title: "재교정 일정 끝 🎉",
          text: "1년치 교정 일정을 한 화면에서 봤습니다. 같은 달에 몰린 설비는 '갱신 묶음' 탭에서 한 번에 맡길 묶음으로 볼 수 있습니다." }
      ] }
  ] });
})();
