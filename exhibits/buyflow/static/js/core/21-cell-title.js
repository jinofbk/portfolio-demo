// 한 줄로 자른 목록 칸(table.one-line 의 거래처·프로젝트·품목)에 마우스를 올리면 잘린 글 전체를 툴팁으로 (2026-11-26).
document.addEventListener('mouseover', (e) => {
  const td = e.target.closest && e.target.closest('table.one-line td');
  if (td && !td.title && td.scrollWidth > td.clientWidth) td.title = td.textContent.replace(/\s+/g, ' ').trim();
});
