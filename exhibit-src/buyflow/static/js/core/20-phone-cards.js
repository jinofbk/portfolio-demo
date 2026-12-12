// 폰 카드 자동 이름표 — table.ph-cards.ph-auto (29-phone.css "자동 카드")
// 머리줄(th) 글자를 각 칸의 data-ph 로 복사해 폰 카드에서 "이름표 값" 줄로 보이게 한다.
// 표마다 그리드를 따로 짜지 않으려고(자금 6표·입출고·품목·로그 등) 공통으로 처리.
// 빈 칸은 .ph-empty 로 숨김. PC(761px 이상)는 손대지 않는다.
(function () {
  if (!window.matchMedia('(max-width: 760px), ((pointer: coarse) and (max-height: 500px))').matches) return;
  document.querySelectorAll('table.ph-auto').forEach(function (tbl) {
    const headRows = tbl.querySelectorAll('thead tr');
    if (!headRows.length) return;
    const ths = [...headRows[headRows.length - 1].children];
    const labels = ths.map(function (th) { return th.textContent.replace(/[▲▼↑↓]/g, '').trim(); });
    // 두 줄 머리(그룹 colspan + 칸 이름)에서 같은 이름이 두 번 나오면 그룹 이름을 앞에 붙인다 (세금계산서 대조표)
    if (headRows.length > 1) {
      const groups = [];
      [...headRows[0].children].forEach(function (g) {
        for (let k = 0; k < (g.colSpan || 1); k++) groups.push(g.textContent.trim());
      });
      labels.forEach(function (l, i) {
        if (l && labels.indexOf(l) !== i && groups[i]) labels[i] = groups[i] + ' ' + l;
      });
    }
    tbl.querySelectorAll('tbody tr').forEach(function (tr) {
      [...tr.children].forEach(function (td, i) {
        if (!td.hasAttribute('data-ph')) td.setAttribute('data-ph', labels[i] || '');
        if (!td.textContent.trim() && !td.querySelector('input, select, button, img, svg')) td.classList.add('ph-empty');
      });
    });
  });
})();

// 탭 줄(.status-tabs·.settings-subnav)이 화면 밖으로 이어지면 오른쪽 끝을 흐리게(.has-more) — 7개 중 4개만 보이는데 표시가 없었다.
// 현재 탭은 보이는 자리로. 끝까지 밀면 흐림 해제.
(function () {
  if (!window.matchMedia('(max-width: 760px), ((pointer: coarse) and (max-height: 500px))').matches) return;
  document.querySelectorAll('.status-tabs, .settings-subnav').forEach(function (bar) {
    const upd = function () { bar.classList.toggle('has-more', bar.scrollWidth - bar.clientWidth - bar.scrollLeft > 4); };
    bar.addEventListener('scroll', upd, { passive: true });
    const cur = bar.querySelector('.active, .is-active');
    if (cur) cur.scrollIntoView({ inline: 'center', block: 'nearest' });
    upd();
  });
})();
