// 08-inbox.js — 인박스 (알림 센터)
// app.js 분할본 (원본 506-578행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // --- 인박스 (알림 센터) ---
    (function setupInbox() {
      const btn = document.getElementById('inbox-toggle');
      const badge = document.getElementById('inbox-badge');
      const popup = document.getElementById('inbox-popup');
      const body = document.getElementById('inbox-body');
      const refresh = document.getElementById('inbox-refresh');
      if (!btn || !popup) return;
      const SEV_ICON = { error: '⚠', warning: '◐', info: 'ℹ' };
      async function load() {
        if (body) body.innerHTML = '<div class="inbox-loading">불러오는 중…</div>';
        try {
          const r = await fetch('/api/inbox');
          const data = await r.json();
          renderItems(data.items || []);
          updateBadge(data.count || 0);
        } catch (_) {
          if (body) body.innerHTML = '<div class="inbox-loading">불러오기 실패</div>';
        }
      }
      function updateBadge(n) {
        if (!badge) return;
        badge.textContent = n;
        badge.hidden = n === 0;
      }
      function renderItems(items) {
        if (!body) return;
        if (items.length === 0) {
          body.innerHTML = '<div class="inbox-empty">처리할 알림이 없습니다</div>';
          return;
        }
        const SEV_SAFE = { error: 'error', warning: 'warning', info: 'info' };
        body.innerHTML = items.map((it) => `
          <a href="${escapeHtmlSimple(it.href || '')}" class="inbox-item inbox-${SEV_SAFE[it.severity] || 'info'}">
            <span class="inbox-sev">${SEV_ICON[it.severity] || '·'}</span>
            <div class="inbox-text">
              <div class="inbox-label">${escapeHtmlSimple(it.label)}</div>
              <div class="inbox-sub">${escapeHtmlSimple(it.sub || '')}</div>
            </div>
          </a>
        `).join('');
      }
      function escapeHtmlSimple(s) {
        return String(s).replace(/[&<>"']/g, (c) => (
          { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]
        ));
      }
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = popup.hidden;
        popup.hidden = !isHidden;
        if (isHidden) load();
      });
      refresh?.addEventListener('click', load);
      document.getElementById('inbox-close')?.addEventListener('click', () => {
        popup.hidden = true;
      });
      // 바깥을 눌러 닫을 때 그 아래 링크(폰에선 발주서 카드)까지 눌려 페이지가 넘어갔다 — 캡처 단계에서 삼킨다
      document.addEventListener('click', (e) => {
        if (popup.hidden) return;
        if (!popup.contains(e.target) && !btn.contains(e.target)) {
          popup.hidden = true;
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);
      // ESC 로 닫기
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !popup.hidden) {
          popup.hidden = true;
        }
      });
      // 페이지 진입 시 badge 만 미리 조회 (popup 안 열어도 알림 개수 표시)
      load();
    })();
