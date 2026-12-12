// 흐름 보드 — 입고 등 버튼을 누르면 페이지를 새로 읽으므로 보던 자리를 되돌린다.
// 다시 읽으면 펼친 줄이 접혀 높이가 달라지니 스크롤 값이 아니라 누른 줄 기준으로 맞춘다.
// 그 줄이 목록에서 빠지면(입고 끝) 다음 줄을 그 자리에 둔다.
(function () {
  const KEY = 'flow:scroll';
  const TOP_MIN = 60;  // 줄이 화면 위로 지나가 있었으면 여기 둠 (모바일 상단 메뉴 띠에 안 가리게)
  const page = document.querySelector('.flow-page');
  const here = location.pathname + location.search;

  let saved = null;
  try {
    saved = JSON.parse(sessionStorage.getItem(KEY));
    sessionStorage.removeItem(KEY);
  } catch (_) {}
  if (saved && saved.url === here) {
    const el = saved.ids.map((id) => id && document.getElementById(id)).find(Boolean);
    if (el) window.scrollBy(0, el.getBoundingClientRect().top - Math.max(saved.top, TOP_MIN));
    else window.scrollTo(0, saved.y);
  }

  page.addEventListener('submit', (e) => {
    if (e.target.method !== 'post') return;  // 찾기 폼은 새 목록이니 맨 위로
    const row = e.target.closest('.flow-row');
    const rows = [...page.querySelectorAll('.flow-row')];
    const next = row && rows[rows.indexOf(row) + 1];
    try {
      sessionStorage.setItem(KEY, JSON.stringify({
        url: here, y: window.scrollY,
        top: row ? row.getBoundingClientRect().top : 0,
        ids: row ? [row.id, next && next.id] : [],
      }));
    } catch (_) {}
  });
})();
