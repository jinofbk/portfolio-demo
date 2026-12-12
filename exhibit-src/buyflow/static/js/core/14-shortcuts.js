// 14-shortcuts.js — 단축키 (F2/F3/F8/ESC)
// app.js 분할본 (원본 1154-1262행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // --- 단축키 ---
    // F2: 발주서/구매서 목록에서 신규 입력 모달 열기
    // F3: 페이지의 검색 필터 바(.filter-row) 토글 — 펼쳐지면 검색 input 포커스
    // F8: 현황(요약) 페이지에서 조회 버튼 누르기
    // ESC: 검색 input에 포커스 중이면 비우고 필터 바 닫음
    function toggleFilterRow(show) {
      const row = document.querySelector('.filter-row');
      if (!row) return;
      const isHidden = row.classList.contains('is-collapsed');
      const willShow = (show === undefined) ? isHidden : show;
      row.classList.toggle('is-collapsed', !willShow);
      if (willShow) {
        const input = row.querySelector('input[type="text"], input[type="search"]');
        if (input) { input.focus(); input.select(); }
      } else {
        clearListFilter(row);
      }
    }
    // 폰: 필터 칸이 화면을 다 먹으니 비어 있으면 접힌 채 시작 (탭 줄 [검색] 으로 펼침)
    window.addEventListener('load', () => {
      const row = document.querySelector('.filter-row');
      if (!row || !matchMedia('(max-width: 760px), ((pointer: coarse) and (max-height: 500px))').matches) return;
      const used = row.querySelector('.filter-chip-tag')
        || [...row.querySelectorAll('input[type="text"], input[type="search"], input[type="date"]')].some((i) => i.value);
      if (!used) row.classList.add('is-collapsed');
    });
    function clearListFilter(row) {
      // 검색 input만 비우고 다른 필터(거래처·프로젝트·기간·정렬)는 그대로 둔다.
      const input = row && row.querySelector('.search-box input');
      if (input) input.value = '';
      if (typeof applyFilters === 'function') applyFilters();
    }
    // 단축키 기본 동작:
    //  F2          — 발주/구매 목록에서 신규 모달
    //  F3          — 검색 필터 바 토글
    //  F8          — 현황 페이지 조회 버튼
    //  Esc         — 검색 닫기. 모달 닫기는 dialog native + 모달 안(iframe)에선 11-modal.js
    //  Ctrl+S      — 폼 저장 (data-no-enter-submit 가 있는 form 의 submit 버튼)
    //  Ctrl+Enter  — 라인 표가 있는 페이지에서 + 행 추가 버튼 클릭
    //  Delete      — 목록에서 선택된 행 일괄 삭제 트리거
    //  ?           — 단축키 도움말 토스트
    document.addEventListener('keydown', (e) => {
      // input/textarea 안 typing 중이면 일부 키 무시 (단 Ctrl+S 같은 modifier 조합은 허용).
      const inTyping = ['INPUT', 'TEXTAREA', 'SELECT'].includes(
        document.activeElement?.tagName
      );
      if (e.key === 'F2') {
        const path = window.location.pathname;
        let newUrl = null;
        if (path === '/') newUrl = '/orders/new';
        else if (path === '/purchases') newUrl = '/purchases/new';
        if (newUrl && editModal && editFrame) {
          e.preventDefault();
          modalInitialLoad = true;
          resetModalInlineStyles();
          editModal.classList.add('is-rising');
          editFrame.src = newUrl + '?embed=1';
          editModal.showModal();
        }
      } else if (e.key === 'F3') {
        if (document.querySelector('.filter-row')) {
          e.preventDefault();
          toggleFilterRow();
        }
      } else if (e.key === 'F8') {
        if (window.location.pathname === '/reports') {
          const form = document.querySelector('form[action="/reports"]');
          if (form) { e.preventDefault(); form.submit(); }
        }
      } else if (e.key === 'Escape') {
        const row = document.querySelector('.filter-row');
        if (row && !row.classList.contains('is-collapsed') &&
            row.contains(document.activeElement)) {
          e.preventDefault();
          toggleFilterRow(false);
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        // BOM 편집기는 자체 Ctrl+S(트리 저장)를 가짐 — 여기서 또 처리하면
        // 저장 + 폼 submit 이 동시에 발화한다. 그쪽에 양보.
        if (document.getElementById('bom-save')) return;
        // Ctrl+S — 현재 폼의 submit 버튼을 누른 효과. 폼 안에서만 동작.
        const form = document.activeElement?.closest('form') || document.querySelector('form[data-no-enter-submit]');
        if (form) {
          const btn = form.querySelector('button[type="submit"]');
          if (btn) {
            e.preventDefault();
            btn.click();
          }
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        // Ctrl+Enter — 라인 표 있는 폼에서 "+ 줄 추가" 버튼 클릭
        const addBtn = document.getElementById('add-line');
        if (addBtn) {
          e.preventDefault();
          addBtn.click();
          // 마지막 줄 첫 번째 input 으로 focus 이동
          const lastRow = document.querySelector('#lines-body tr:last-child');
          const firstInput = lastRow?.querySelector('input:not([type=hidden])');
          firstInput?.focus();
        }
      } else if (e.key === 'Delete' && !inTyping) {
        // Delete — 목록에서 선택된 행이 있으면 일괄 삭제 버튼 트리거
        const checked = document.querySelectorAll('.row-check:checked');
        if (checked.length > 0) {
          const delBtn = document.getElementById('bulk-delete');
          if (delBtn) { e.preventDefault(); delBtn.click(); }
        }
      } else if (e.key === '?' && !inTyping) {
        e.preventDefault();
        if (window.top && window.top.toast) {
          window.top.toast({
            msg: 'F2 신규 · F3 검색 · F8 조회 · Ctrl+S 저장 · Ctrl+Enter 줄추가 · Delete 일괄삭제',
            duration: 6000,
          });
        }
      }
    });