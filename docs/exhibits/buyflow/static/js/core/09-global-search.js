// 09-global-search.js — 사이드바 통합 검색·다크/라이트 토글
// app.js 분할본 (원본 579-671행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // --- 통합 검색 (사이드바) ---
    (function setupGlobalSearch() {
      const input = document.getElementById('global-search-input');
      const popup = document.getElementById('global-search-popup');
      if (!input || !popup) return;
      const KIND_LABEL = {
        plan: '물량', order_sum: '발주 합계', order_line: '발주 줄',
        order: '발주', purchase: '구매', vendor: '거래처',
        item: '품목', project: '프로젝트',
      };
      let debounce;
      let activeIdx = -1;
      let searchSeq = 0; // 응답 순서 보정 — 늦게 도착한 옛 응답이 최신 결과를 덮지 않게
      async function runSearch() {
        const q = input.value.trim();
        if (!q) { popup.hidden = true; popup.innerHTML = ''; return; }
        const seq = ++searchSeq;
        try {
          const r = await fetch('/api/search?q=' + encodeURIComponent(q));
          const data = await r.json();
          if (seq !== searchSeq) return; // 그 사이 새 검색이 나감 — 이 응답은 폐기
          renderResults(data.results || []);
        } catch (e) {}
      }
      function renderResults(items) {
        activeIdx = items.length > 0 ? 0 : -1;
        if (items.length === 0) {
          popup.innerHTML = '<div class="gs-empty">결과 없음</div>';
        } else {
          // href 도 escape — 지금은 서버 생성 경로지만 규약은 전 필드 동일하게.
          popup.innerHTML = items.map((it, i) => `
            <a href="${escapeHtml(it.href || '')}" class="gs-item ${i === 0 ? 'is-active' : ''}" data-idx="${i}">
              <span class="gs-kind">${escapeHtml(KIND_LABEL[it.kind] || it.kind)}</span>
              <span class="gs-label">${escapeHtml(it.label)}</span>
              <span class="gs-sub">${escapeHtml(it.sub || '')}</span>
            </a>
          `).join('');
        }
        popup.hidden = false;
      }
      function escapeHtml(s) {
        return String(s).replace(/[&<>"']/g, (c) => (
          { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]
        ));
      }
      function moveActive(delta) {
        const items = [...popup.querySelectorAll('.gs-item')];
        if (items.length === 0) return;
        items[activeIdx]?.classList.remove('is-active');
        activeIdx = (activeIdx + delta + items.length) % items.length;
        const cur = items[activeIdx];
        cur.classList.add('is-active');
        cur.scrollIntoView({ block: 'nearest' });
      }
      input.addEventListener('input', () => {
        clearTimeout(debounce);
        debounce = setTimeout(runSearch, 200);
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') { e.preventDefault(); moveActive(1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); moveActive(-1); }
        else if (e.key === 'Enter') {
          const cur = popup.querySelector('.gs-item.is-active');
          if (cur) { e.preventDefault(); window.location.href = cur.href; }
        } else if (e.key === 'Escape') {
          input.value = '';
          popup.hidden = true;
          input.blur();
        }
      });
      // Ctrl/Cmd+K focus
      document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          input.focus();
          input.select();
        }
      });
      // 바깥 클릭 시 popup 닫기
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.global-search')) {
          popup.hidden = true;
        }
      });
    })();

    // --- 다크/라이트 모드 토글 ---
    document.getElementById('theme-toggle')?.addEventListener('click', () => {
      const cur = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      if (cur === 'dark') document.documentElement.dataset.theme = 'dark';
      else delete document.documentElement.dataset.theme;
      try { localStorage.setItem('buyflow-theme', cur); } catch (e) {}
    });
