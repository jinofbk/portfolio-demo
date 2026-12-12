// 10-row-select.js — 표 전체 선택 체크박스·선택 행 하이라이트
// app.js 분할본 (원본 672-692행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // --- 전체 선택 체크박스 — 같은 표의 모든 행 체크 토글 + 선택 행 하이라이트 ---
    function syncRowSelected(check) {
      const tr = check.closest('tr');
      if (tr) tr.classList.toggle('is-selected', check.checked);
    }
    document.addEventListener('change', (e) => {
      if (e.target.classList && e.target.classList.contains('check-all')) {
        const table = e.target.closest('table');
        if (!table) return;
        table.querySelectorAll('.row-check').forEach((c) => {
          // 필터로 숨겨진 행은 전체 선택에서 제외 — 보이는 결과만 선택.
          const tr = c.closest('tr');
          if (tr && tr.style.display === 'none') return;
          c.checked = e.target.checked;
          syncRowSelected(c);
        });
      } else if (e.target.classList && e.target.classList.contains('row-check')) {
        syncRowSelected(e.target);
      }
    });

    // --- 선택 개수·합계(#selected-count·#selected-sum)·선택해제(#selection-clear) ---
    // 발주·구매 목록이 같은 코드를 두 벌 갖고 있던 것(2026-11-03). 요약 칸이 없는 화면은 그냥 지나감.
    function updateSelectedSummary() {
      const countEl = document.getElementById('selected-count');
      if (!countEl) return;
      const checks = document.querySelectorAll('.row-check:checked');
      let sum = 0;
      checks.forEach((c) => { sum += parseFloat(c.dataset.amount || 0); });
      countEl.textContent = checks.length;
      document.getElementById('selected-sum').textContent = Math.round(sum).toLocaleString('ko-KR');
      document.querySelector('.action-bar')?.classList.toggle('is-idle', checks.length === 0);
    }
    document.addEventListener('change', (e) => {
      if (e.target.classList?.contains('row-check') || e.target.classList?.contains('check-all')) updateSelectedSummary();
    });
    document.getElementById('selection-clear')?.addEventListener('click', () => {
      document.querySelectorAll('.row-check, .check-all').forEach((c) => { c.checked = false; syncRowSelected(c); });
      updateSelectedSummary();
    });
    updateSelectedSummary();
