// 설비관리 튜토리얼 단계 — 공통 띠(shell.js)의 museumTour 가 돌린다.
// 한 페이지 앱이라 주소가 안 바뀐다: 지금 화면은 켜진 메뉴(.dk-navi.on)와 열린 상세(.modal)로 판단한다.
(function () {
  var q = function (s) { return document.querySelector(s); };
  var navi = function (label) { return [].slice.call(document.querySelectorAll(".dk-navi")).filter(function (b) { return b.textContent.trim().indexOf(label) === 0; })[0]; };
  var on = function (label) { var b = q(".dk-navi.on"); return !!b && b.textContent.trim().indexOf(label) === 0; };
  var goNav = function (label) { return function () { var m = q(".modal-close"); if (m) m.click(); var b = navi(label); if (b) b.click(); }; };
  var SAVED = "fac-tour-saved";
  // 상세의 [저장]을 실제로 눌렀는지 (저장하면 상세가 바로 닫혀서 화면만으로는 저장/닫기를 못 가른다)
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".modal-actions .btn.primary");
    if (b && !b.disabled) try { sessionStorage.setItem(SAVED, "1"); } catch (x) {}
  }, true);
  var PHONE = matchMedia("(max-width: 760px), ((pointer: coarse) and (max-height: 500px))").matches;   // 앱의 MOBILE_Q 와 같게

  if (PHONE) {   // 폰 화면은 현장에서 설비를 찾아보는 다른 화면 — 짧게 안내만
    museumTour({ steps: [
      { title: "울림음향 설비 담당이 되어 봅시다",
        text: "측정기·생산설비의 교정 기한, 인증, 정부에 내는 직접생산확인 서류를 한곳에서 챙기는 앱입니다. 폰 화면은 현장에서 설비를 찾아보고 사진을 올리는 용도라 단순하게 만들었습니다. 목록을 눌러 설비 상세를 열어 보세요.",
        next: "둘러보기" },
      { title: "PC 화면에서 더 많이",
        text: "기한 관리, 직접생산 설비 갖춤 현황, 서류 모음은 PC 화면에 있습니다. PC로 열면 단계별 안내가 처음부터 나옵니다. 띠의 '사용법'으로 이 안내를 다시 열 수 있습니다.",
        next: "끝내기" }
    ] });
    return;
  }

  museumTour({ steps: [
    { title: "울림음향 설비 담당이 되어 봅시다",
      text: "측정기·생산설비 수십 대의 교정 기한, 인증, 정부에 내는 직접생산확인 서류를 한곳에서 챙기는 앱입니다. 설비 목록을 한 번 적어 두면 기한 알림과 서류가 거기서 나옵니다. 데이터는 모두 가짜입니다.",
      next: "시작하기" },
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
      init: function () { try { sessionStorage.removeItem(SAVED); } catch (x) {} return {}; },
      done: function () { try { return sessionStorage.getItem(SAVED) === "1" && !q(".modal"); } catch (x) { return false; } } },
    { title: "목록에서 빠졌습니다",
      text: "방금 고친 설비는 기한이 넉넉해져서 '조치 필요'에서 내려갔습니다. 바뀐 내용은 설비 상세의 '변경 이력'에도 남습니다.",
      target: ".dkh-card", go: goNav("홈"), goLabel: "홈으로" },
    { title: "직접생산확인 챙기기",
      text: "정부 조달에 내는 직접생산확인은 품목마다 정해진 설비를 갖춰야 받습니다. 메뉴의 '직접생산 현황'을 누르세요.",
      target: function () { return navi("직접생산 현황"); }, go: goNav("직접생산 현황"), goLabel: "직접생산 현황으로",
      done: function () { return on("직접생산 현황"); } },
    { title: "설비 목록이 곧 서류",
      text: "품목마다 필요한 설비를 갖췄는지가 막대로 보입니다. 갖춘 것, 교정을 다시 받아야 하는 것, 없는 것이 나뉩니다. 설비 목록을 고치면 여기도 같이 바뀌고, 제출 서류의 설비 칸도 여기서 채워집니다.",
      target: ".dkj-list", go: goNav("직접생산 현황"), goLabel: "직접생산 현황으로" },
    { title: "설비관리 한 바퀴 끝 🎉",
      text: "기한 확인 → 설비 고치기 → 직접생산 갖춤까지 봤습니다. 설비·인증·재교정 차트·서류 모음 화면도 둘러보세요. 띠의 '처음으로'는 데이터를 처음 상태로 돌리고, '사용법'은 이 안내를 다시 엽니다.",
      next: "끝내기" }
  ] });
})();
