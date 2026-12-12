// 전시물 공통 띠. 전시물 페이지 <head>에 한 줄: <script src="../shell.js" data-name="설비관리"></script>
// 데이터는 페이지 안 메모리에만 있으니 "처음으로" = 새로고침.
// 새로고침해도 데이터가 남는 전시물(바이플로우)은 data-reset="처음 주소" · data-note="안내 글"을 준다
(function () {
  var me = document.currentScript;
  var name = (me && me.dataset.name) || "전시물";
  var home = me.src.replace(/exhibits\/shell\.js(\?.*)?$/, "");   // 전시관 첫 화면 — 전시물 주소 깊이와 무관하게
  var reset = me.dataset.reset;
  var note = me.dataset.note || "데이터는 모두 가짜 · 새로고침하면 처음 상태로";
  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = me.src.replace(/shell\.js(\?.*)?$/, "shell.css");
  document.head.appendChild(css);

  function mount() {
    var band = document.createElement("div");
    band.className = "museum-band";
    band.setAttribute("role", "banner");
    band.innerHTML =
      '<a>← 전시관</a>' +
      "<b></b>" +
      '<span class="note"><i class="long"></i><i class="short">가짜 데이터</i></span>' +
      '<button type="button">처음으로</button>';
    band.querySelector("a").href = home;
    band.querySelector(".note .long").textContent = note;
    var b = band.querySelector("b");
    b.textContent = name;
    b.insertAdjacentHTML("beforeend", '<i class="long"> 전시 중</i>');
    band.querySelector("button").addEventListener("click", function () { if (reset) location.href = reset; else location.reload(); });
    document.body.prepend(band);
  }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
