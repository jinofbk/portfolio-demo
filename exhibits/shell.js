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
      '<span class="note"><i class="long"></i><i class="short"></i></span>' +
      '<button type="button">처음으로</button>';
    band.querySelector("a").href = home;
    band.querySelector(".note .long").textContent = note;
    band.querySelector(".note .short").textContent = me.dataset.short || "가짜 데이터";
    var b = band.querySelector("b");
    b.textContent = name;
    b.insertAdjacentHTML("beforeend", '<i class="long"> 전시 중</i>');
    band.querySelector("button").addEventListener("click", function () {
      try { localStorage.removeItem(stepKey); } catch (e) {}
      if (reset) location.href = reset; else location.reload();
    });
    if (me.dataset.tour) {
      var help = document.createElement("button");
      help.type = "button"; help.className = "help"; help.textContent = "사용법";
      help.addEventListener("click", function () { save(null, 0, {}); setOff(false); if (tour) tour.show(); });
      band.querySelector(".note").after(help);
    }
    document.body.prepend(band);
    if (me.dataset.tour) {
      var s = document.createElement("script");
      s.src = me.dataset.tour;
      document.head.appendChild(s);
    }
  }

  // ── 튜토리얼: 전시물이 data-tour="단계 파일"을 주면 그 파일이 museumTour({intro, tours}) 를 부른다 ──
  // 처음엔 미션 목록 카드. 미션 = {id, title, desc, steps}, 마지막 단계는 끝 안내.
  // 단계: {title, text, target: 선택자|함수(iframe 안 요소도 됨), go: 주소|함수, done: 함수(mem), init: 함수 → mem}. done 이 없으면 [다음] 버튼.
  // 진행 칸은 데이터가 남는 전시물(data-reset)이면 localStorage, 아니면 새로고침 = 목록부터(데이터도 처음이므로).
  var stepKey = "museum-tour-step:" + name, offKey = "museum-tour-off:" + name, doneKey = "museum-tour-done:" + name;
  var tour = null;
  function load() { try { return JSON.parse(localStorage.getItem(stepKey)) || { t: null, i: 0, mem: {} }; } catch (e) { return { t: null, i: 0, mem: {} }; } }
  function save(t, i, mem) { try { localStorage.setItem(stepKey, JSON.stringify({ t: t, i: i, mem: mem })); } catch (e) {} }
  function doneList() { try { return JSON.parse(localStorage.getItem(doneKey)) || []; } catch (e) { return []; } }
  function markDone(id) { var d = doneList(); if (d.indexOf(id) < 0) { d.push(id); try { localStorage.setItem(doneKey, JSON.stringify(d)); } catch (e) {} } }
  function isOff() { try { return localStorage.getItem(offKey) === "1"; } catch (e) { return false; } }
  function setOff(v) { try { if (v) localStorage.setItem(offKey, "1"); else localStorage.removeItem(offKey); } catch (e) {} }
  if (!reset) try { localStorage.removeItem(stepKey); } catch (e) {}

  window.museumTour = function (def) {
    var tours = def.tours, st = load(), steps = [], spot, card, timer, lastTarget, entered = -1;
    function sync() {   // st.t(미션 id) → steps. 모르는 id 면 목록으로
      var t = tours.filter(function (x) { return x.id === st.t; })[0];
      if (!t) st.t = null;
      steps = t ? t.steps : [];
      if (st.i >= steps.length) st.i = 0;
      return t;
    }
    // 화면 기준 사각형 — 모달 iframe(겹친 것까지) 안의 요소면 바깥 frame 위치를 더한다. frame 이 접혀 있으면 null
    function rectOf(el) {
      var r = el.getBoundingClientRect(), x = r.left, y = r.top, w = el.ownerDocument.defaultView;
      try {
        while (w && w !== window && w.frameElement) {
          var f = w.frameElement, fr = f.getBoundingClientRect();
          if (!fr.width || !fr.height) return null;
          x += fr.left + f.clientLeft; y += fr.top + f.clientTop; w = w.parent;
        }
      } catch (e) { return null; }
      return { left: x, top: y, right: x + r.width, bottom: y + r.height, width: r.width, height: r.height };
    }
    function pick(t) {
      if (!t) return null;
      var el = typeof t === "function" ? t() : document.querySelector(t);
      if (!el || card.contains(el)) return null;   // 카드 자신의 '가기' 단추가 같은 주소라 선택자에 걸릴 수 있다
      // 접힌 <details> 안은 없는 셈 — 요즘 Chrome 은 접힌 내용에도 크기를 돌려준다
      var d = el.closest("details:not([open])");
      if (d && !(d.querySelector("summary") || d).contains(el)) return null;
      var r = rectOf(el);
      return r && (r.width || r.height) ? el : null;   // 닫힌 서랍(display:none) 안이면 없는 셈
    }
    function hookScroll(el) {   // iframe 안 스크롤은 바깥 scroll 이벤트로 안 온다 — 그 창마다 한 번 건다
      for (var w = el.ownerDocument.defaultView; w && w !== window; w = w.parent) {
        if (w.__mtScroll) continue;
        w.__mtScroll = 1;
        w.addEventListener("scroll", function () { if (spot && !spot.hidden) place(); }, { passive: true, capture: true });
      }
    }
    function build() {
      addEventListener("scroll", function () { if (spot && !spot.hidden) place(); }, { passive: true, capture: true });
      addEventListener("resize", function () { if (spot && !spot.hidden) place(); });
      spot = document.createElement("div"); spot.className = "mt-spot";
      card = document.createElement("div"); card.className = "mt-card"; card.setAttribute("role", "dialog"); card.setAttribute("aria-live", "polite");
      spot.popover = card.popover = "manual";
      raise();
    }
    // 앱 모달(<dialog>.showModal)은 맨 위 층(top layer)이라 z-index 로는 못 덮고, 바깥은 클릭이 막힌다(inert).
    // 그래서 카드를 열린 모달 안으로 옮기고 popover 로 맨 위 층에 다시 올린다. 모달이 닫히면 body 로 돌아온다
    function raise() {
      var ds = document.querySelectorAll("dialog[open]"), host = ds.length ? ds[ds.length - 1] : document.body;
      if (card.parentNode === host && card.__mtN === ds.length) return;
      card.__mtN = ds.length;
      host.append(spot, card);
      try { spot.showPopover(); card.showPopover(); } catch (e) {}
    }
    function frame(head, title, text) {
      card.innerHTML =
        '<div class="mt-top"><span class="mt-n"></span><span class="mt-dots">' + head + '</span>' +
        '<button type="button" class="mt-x" aria-label="닫기" title="튜토리얼 닫기 (띠의 사용법으로 다시 열기)">×</button></div>' +
        "<h3></h3><p></p>";
      card.querySelector("h3").textContent = title;
      card.querySelector("p").textContent = text;
      card.querySelector(".mt-x").onclick = function () { setOff(true); hide(); };
    }
    function toMenu() { st = { t: null, i: 0, mem: {} }; save(null, 0, {}); entered = -1; render(); }
    function menu() {   // 미션 목록 — 끝낸 미션엔 ✓
      var done = doneList();
      frame("", def.intro.title, def.intro.text);
      card.querySelector(".mt-n").textContent = "미션 고르기";
      var list = document.createElement("div"); list.className = "mt-list";
      tours.forEach(function (t) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "mt-item" + (done.indexOf(t.id) >= 0 ? " done" : "");
        b.innerHTML = "<b></b><small></small><span class=\"mt-len\"></span>";
        b.querySelector("b").textContent = t.title;
        b.querySelector("small").textContent = t.desc;
        b.querySelector(".mt-len").textContent = done.indexOf(t.id) >= 0 ? "✓ 해 봄" : (t.steps.length - 1) + "단계";
        b.onclick = function () { st = { t: t.id, i: 0, mem: {} }; save(t.id, 0, {}); entered = -1; render(); };
        list.appendChild(b);
      });
      card.appendChild(list);
      lastTarget = null;
      place();
    }
    function render() {
      var t = sync();
      if (!t) { entered = -1; return menu(); }
      var s = steps[st.i], last = st.i === steps.length - 1;
      if (entered !== st.i) {
        entered = st.i;
        // init 은 단계에 처음 들어올 때 한 번만 (페이지가 새로 떠도 다시 돌지 않게 mem 에 표시)
        if (s.init && !(st.mem && st.mem._in)) { st.mem = s.init() || {}; st.mem._in = 1; save(st.t, st.i, st.mem); }
        if (last) markDone(st.t);
        lastTarget = null;
      }
      var dots = steps.slice(0, -1).map(function (_, k) { return '<i class="' + (k < st.i ? "on" : k === st.i ? "now" : "") + '"></i>'; }).join("");
      frame(dots, s.title, s.text);
      card.querySelector(".mt-n").textContent = t.title + " · " + (last ? "완료" : (st.i + 1) + " / " + (steps.length - 1));
      card.insertAdjacentHTML("beforeend", '<div class="mt-act"></div>');
      var act = card.querySelector(".mt-act");
      if (!last) act.insertAdjacentHTML("beforeend", '<button type="button" class="mt-back">' + (st.i > 0 ? "이전" : "미션 목록") + "</button>");
      if (s.go && !pick(s.target)) {   // go: 주소(여러 페이지 앱) 또는 함수(한 페이지 앱 — 메뉴를 대신 눌러 줌)
        var a = document.createElement(typeof s.go === "function" ? "button" : "a");
        a.className = "mt-go"; a.textContent = s.goLabel || "그 화면으로 가기";
        if (typeof s.go === "function") { a.type = "button"; a.onclick = s.go; } else a.href = s.go;
        act.appendChild(a);
      }
      if (!s.done) act.insertAdjacentHTML("beforeend", '<button type="button" class="mt-next">' + (s.next || (last ? "다른 미션 고르기" : "다음")) + "</button>");
      else act.insertAdjacentHTML("beforeend", '<span class="mt-wait">직접 해 보세요</span>');
      var back = card.querySelector(".mt-back"); if (back) back.onclick = function () { if (st.i > 0) go(st.i - 1); else toMenu(); };
      var nx = card.querySelector(".mt-next"); if (nx) nx.onclick = function () { if (last) toMenu(); else go(st.i + 1); };
      place();
    }
    function place() {
      raise();
      if (card.classList.contains("ok")) { spot.style.display = "none"; return; }   // 완료 표시 중: 끝난 곳 강조는 끄고 카드는 제자리
      var s = (st.t && steps[st.i]) || {}, el = pick(s.target);
      if (el !== lastTarget) {   // 화면 밖에 있을 때만 굴린다 (큰 칸을 center 로 굴리면 앱 바깥 문서까지 밀린다)
        lastTarget = el;
        var rr = el && rectOf(el);
        if (el) hookScroll(el);
        // 옆으로 넘치는 표(폰) 안이면 가로로도
        if (el && (rr.bottom < 44 || rr.top > innerHeight - 40 || rr.right > innerWidth || rr.left < 0))
          el.scrollIntoView({ block: rr.height < innerHeight * 0.6 ? "center" : "start", inline: "nearest", behavior: "smooth" });
      }
      var phone = innerWidth <= 640;
      spot.className = "mt-spot";
      if (!el && !s.target) {   // 짚을 곳이 없는 카드(시작·끝 안내) — 화면 전체를 어둡게 깔아 카드에 눈이 가게
        spot.className = "mt-spot full"; spot.style.display = "block";
        spot.style.left = spot.style.top = spot.style.width = spot.style.height = "";
      } else if (!el) spot.style.display = "none";
      if (el) {
        var r = rectOf(el), pad = 6;
        spot.style.display = "block";
        spot.style.left = r.left - pad + "px"; spot.style.top = r.top - pad + "px";
        spot.style.width = r.width + pad * 2 + "px"; spot.style.height = r.height + pad * 2 + "px";
      }
      // 카드는 미션마다 짚을 곳 근처로 간다 (완료 표시 중엔 위 첫 줄에서 멈춰 있다)
      card.style.transform = card.style.right = card.style.bottom = card.style.width = "";   // 완료 표시 때 박아 둔 값 풀기
      if (!el) { card.dataset.pos = phone ? "dock" : "mid"; card.style.left = card.style.top = ""; return; }
      if (phone) { card.dataset.pos = r.top > innerHeight * 0.55 ? "dockup" : "dock"; card.style.left = card.style.top = ""; return; }
      card.dataset.pos = "";
      var cw = card.offsetWidth, ch = card.offsetHeight, gap = 14;
      var top = r.bottom + gap + ch < innerHeight ? r.bottom + gap : r.top - gap - ch;
      if (top < 44) top = Math.min(innerHeight - ch - 12, Math.max(44, r.top));   // 위아래 다 모자라면 옆으로
      var left = Math.min(innerWidth - cw - 12, Math.max(12, r.left));
      if (top === r.top || (top < r.bottom && top + ch > r.top)) left = r.right + gap + cw < innerWidth ? r.right + gap : Math.max(12, r.left - gap - cw);
      card.style.left = left + "px"; card.style.top = top + "px";
    }
    function go(i) { st.i = Math.max(0, Math.min(steps.length - 1, i)); st.mem = {}; save(st.t, st.i, st.mem); entered = -1; render(); }
    function tick() {
      if (!st.t) return place();
      var s = steps[st.i];
      if (s.done) {
        var ok = false; try { ok = s.done(st.mem || {}); } catch (e) {}
        if (ok) {   // 완료 표시는 놓치지 않게 1.6초 — 그동안 카드는 제자리
          // 지금 자리(왼쪽 위 모서리)를 못 박는다 — 가운데·아래 붙임 카드도 글이 바뀌어 높이가 달라질 때 위치가 밀리지 않게
          var fr = card.getBoundingClientRect();
          card.dataset.pos = ""; card.style.transform = "none"; card.style.right = card.style.bottom = "auto";
          card.style.left = fr.left + "px"; card.style.top = fr.top + "px"; card.style.width = fr.width + "px";
          card.classList.add("ok"); spot.style.display = "none";
          var g = card.querySelector(".mt-go"); if (g) g.remove();   // 끝난 미션의 '가기' 버튼은 필요 없다
          var w = card.querySelector(".mt-wait"); if (w) w.textContent = "잘했어요! 다음 단계로";
          // 진행(다음 미션의 init 포함)은 바로 저장한다 — 1.6초 안에 다른 화면으로 가거나 다음 미션을 먼저 해 버려도 놓치지 않게.
          // 화면 내용만 1.6초 뒤에 바꾼다
          var next = st.i + 1, ns = steps[next], mem = {};
          if (ns.init) { mem = ns.init() || {}; mem._in = 1; }
          save(st.t, next, mem);
          clearInterval(timer);
          setTimeout(function () { card.classList.remove("ok"); st.i = next; st.mem = mem; entered = -1; render(); timer = setInterval(tick, 300); }, 1600);
          return;
        }
      }
      var hasGo = !!card.querySelector(".mt-go"), need = !!(s.go && !pick(s.target));
      if (hasGo !== need) render(); else place();
    }
    function show() {
      st = load(); if (!spot) build();
      spot.hidden = card.hidden = false; entered = -1; render();
      clearInterval(timer); timer = setInterval(tick, 300);
    }
    function hide() { clearInterval(timer); if (spot) spot.hidden = card.hidden = true; }
    tour = { show: show };
    if (!isOff()) show();
  };
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
