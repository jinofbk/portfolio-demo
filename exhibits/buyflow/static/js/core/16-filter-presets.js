// 16-filter-presets.js — 필터 프리셋 — 목록 조건 저장/적용
// app.js 분할본 (원본 1360-1475행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // =========================================================
    // 필터 프리셋 — 목록 페이지(.filter-row)의 현재 조건을 이름 붙여 저장/적용.
    // 서버(user_setting, kind='filter-preset') 저장 — 개인/팀공유 구분.
    // =========================================================
    (function setupFilterPresets() {
      const row = document.querySelector('.filter-row');
      if (!row) return;
      const scopeMap = { '/': 'orders-filters', '/purchases': 'purchases-filters' };
      const scope = scopeMap[location.pathname];
      if (!scope) return;

      // UI 주입 — 정렬 select 옆
      const wrap = document.createElement('span');
      wrap.className = 'preset-wrap';
      wrap.innerHTML = `
        <select class="preset-select"><option value="">프리셋…</option></select>
        <button type="button" class="btn ghost preset-save" title="현재 필터 조건을 프리셋으로 저장">저장</button>
        <button type="button" class="btn ghost preset-del" title="선택한 프리셋 삭제">✕</button>
      `;
      row.appendChild(wrap);
      const sel = wrap.querySelector('.preset-select');
      let presets = [];

      async function loadPresets() {
        try {
          const r = await fetch('/api/user-settings/filter-preset/' + scope);
          const j = await r.json();
          presets = j.items || [];
          // 프리셋 이름은 사용자 입력(팀 공유면 타인 입력) — DOM API 로만 삽입.
          sel.textContent = '';
          const ph = document.createElement('option');
          ph.value = '';
          ph.textContent = '프리셋…';
          sel.appendChild(ph);
          presets.forEach((p, i) => {
            const o = document.createElement('option');
            o.value = i;
            o.textContent = (p.shared ? '[공유] ' : '') + p.name;
            sel.appendChild(o);
          });
        } catch (_) {}
      }
      loadPresets();

      function captureState() {
        const state = { chips: {}, q: '', dateFrom: '', dateTo: '', sort: '' };
        state.q = row.querySelector('.search-box input')?.value || '';
        ['vendor', 'project', 'manager', 'item'].forEach((t) => {
          state.chips[t] = chipStackValues(t);
        });
        const dateBox = row.querySelector('[data-filter="date"]');
        if (dateBox) {
          state.dateFrom = dateBox.querySelector('.date-from')?.value || '';
          state.dateTo = dateBox.querySelector('.date-to')?.value || '';
        }
        state.sort = row.querySelector('.sort-select')?.value || '';
        return state;
      }
      function applyState(state) {
        row.classList.remove('is-collapsed');
        const sb = row.querySelector('.search-box input');
        if (sb) sb.value = state.q || '';
        ['vendor', 'project', 'manager', 'item'].forEach((t) => {
          const stack = row.querySelector(`.chip-stack[data-target="${t}"]`);
          if (stack) stack.querySelectorAll('.filter-chip-tag').forEach((c) => c.remove());
          (state.chips?.[t] || []).forEach((v) => addFilterChip(t, v));
        });
        const dateBox = row.querySelector('[data-filter="date"]');
        if (dateBox) {
          const df = dateBox.querySelector('.date-from');
          const dt = dateBox.querySelector('.date-to');
          if (df) df.value = state.dateFrom || '';
          if (dt) dt.value = state.dateTo || '';
        }
        const ss = row.querySelector('.sort-select');
        if (ss && state.sort) ss.value = state.sort;
        if (typeof applyFilters === 'function') applyFilters();
      }

      sel.addEventListener('change', () => {
        const p = presets[+sel.value];
        if (p) {
          try { applyState(JSON.parse(p.value)); } catch (_) {}
        }
      });
      wrap.querySelector('.preset-save').addEventListener('click', async () => {
        const name = await appPrompt('프리셋 이름:', '');
        if (!name) return;
        const shared = await appConfirm('이 프리셋을 누구와 쓸까요?', { okLabel: '팀 공유', cancelLabel: '개인용' });
        await fetch('/api/user-settings/filter-preset/' + scope, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, shared, value: captureState() }),
        });
        if (window.toast) window.toast({ msg: `프리셋 '${name}' 저장됨`, kind: 'success' });
        loadPresets();
      });
      wrap.querySelector('.preset-del').addEventListener('click', async () => {
        const p = presets[+sel.value];
        if (!p) { notify('삭제할 프리셋을 먼저 선택하세요.', 'warning'); return; }
        if (!(await appConfirm(`프리셋 '${p.name}' 을 삭제할까요?`, { danger: true, okLabel: '삭제' }))) return;
        await fetch('/api/user-settings/filter-preset/' + scope
          + '?name=' + encodeURIComponent(p.name) + (p.shared ? '&shared=1' : ''),
          { method: 'DELETE' });
        loadPresets();
      });
    })();

    // 단축키 hint 클릭으로도 토글
    document.addEventListener('click', (e) => {
      if (e.target.closest('.filter-hint')) {
        e.preventDefault();
        toggleFilterRow();
      }
    });
