// 05-attachments.js — 파일 첨부·메모 스레드
// app.js 분할본 (원본 239-401행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // --- 파일 첨부 ---
    (function setupAttachments() {
      const card = document.querySelector('.attachments-card');
      if (!card) return;
      const kind = card.dataset.attachKind;
      const refId = card.dataset.attachRef;
      const list = card.querySelector('#attach-list');
      const fileInput = card.querySelector('#attach-file');
      const submit = card.querySelector('#attach-submit');
      if (!list) return;
      function fmtSize(n) {
        if (n < 1024) return n + 'B';
        if (n < 1024 * 1024) return (n / 1024).toFixed(1) + 'KB';
        return (n / (1024 * 1024)).toFixed(1) + 'MB';
      }
      function esc(s) {
        return String(s).replace(/[&<>"']/g, (c) => (
          { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]
        ));
      }
      async function load() {
        try {
          const r = await fetch(`/api/attachments/${kind}/${refId}`);
          const data = await r.json();
          render(data.items || []);
        } catch (_) {
          list.innerHTML = '<div class="empty">불러오기 실패</div>';
        }
      }
      function render(items) {
        if (items.length === 0) {
          list.innerHTML = '<div class="empty">첨부 파일이 없습니다.</div>';
          return;
        }
        list.innerHTML = items.map((it) => `
          <div class="attach-item">
            <a href="/api/attachments/${it.id}/download" class="attach-link">
              <span class="attach-name">${esc(it.original_name)}</span>
              <span class="attach-meta">${fmtSize(it.size || 0)} · ${esc(it.username || '?')} · ${esc((it.created_at || '').slice(0,16).replace('T', ' '))}</span>
            </a>
            <button type="button" class="attach-del" data-id="${it.id}" title="삭제">×</button>
          </div>
        `).join('');
      }
      async function upload() {
        const files = fileInput.files;
        if (!files || files.length === 0) return;
        submit.disabled = true;
        let ok = 0, fail = 0, shrunk = 0;
        for (let f of files) {
          // 이미지면 자동 축소 (긴 변 1600px JPEG, 원본보다 작을 때만 적용)
          if (window.shrinkImageIfNeeded && f.type.startsWith('image/')) {
            const small = await window.shrinkImageIfNeeded(f, 1600, 0.82);
            if (small && small !== f) { f = small; shrunk++; }
          }
          const fd = new FormData();
          fd.append('file', f);
          try {
            const r = await fetch(`/api/attachments/${kind}/${refId}`, { method: 'POST', body: fd });
            if (r.ok) ok++; else fail++;
          } catch (_) { fail++; }
        }
        fileInput.value = '';
        submit.disabled = false;
        await load();
        if (window.top?.toast) {
          const msg = `${ok}개 업로드${shrunk ? ` · ${shrunk}장 자동 축소` : ''}${fail ? ` · ${fail}개 실패` : ''}`;
          window.top.toast({ msg, kind: fail ? 'warning' : 'success' });
        }
      }
      submit?.addEventListener('click', upload);
      list?.addEventListener('click', async (e) => {
        const btn = e.target.closest('.attach-del');
        if (!btn) return;
        e.preventDefault();
        if (!(await appConfirm('이 첨부를 삭제할까요?', { danger: true, okLabel: '삭제' }))) return;
        try {
          await fetch(`/api/attachments/${btn.dataset.id}`, { method: 'DELETE' });
          load();
        } catch (_) {}
      });
      load();
    })();

    // --- 메모·코멘트 스레드 ---
    // 페이지 안에 .comments-card[data-comments-kind=...] [data-comments-ref=...]
    // 있으면 자동 활성. 텍스트 영역 + 추가 버튼 + 목록 자동 갱신.
    (function setupComments() {
      const card = document.querySelector('.comments-card');
      if (!card) return;
      const kind = card.dataset.commentsKind;
      const refId = card.dataset.commentsRef;
      const list = card.querySelector('#comment-list');
      const body = card.querySelector('#comment-body');
      const submit = card.querySelector('#comment-submit');
      if (!list) return;
      async function load() {
        try {
          const r = await fetch(`/api/comments/${kind}/${refId}`);
          const data = await r.json();
          render(data.items || []);
        } catch (_) {
          list.innerHTML = '<div class="empty">불러오기 실패</div>';
        }
      }
      function esc(s) {
        return String(s).replace(/[&<>"']/g, (c) => (
          { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]
        ));
      }
      function render(items) {
        if (items.length === 0) {
          list.innerHTML = '<div class="empty">아직 메모가 없습니다.</div>';
          return;
        }
        list.innerHTML = items.map((it) => `
          <div class="comment-item">
            <div class="comment-meta">
              <b>${esc(it.username || '익명')}</b>
              <span class="muted">${esc((it.created_at || '').slice(0,16).replace('T',' '))}</span>
              <button type="button" class="comment-del" data-id="${it.id}" title="삭제">×</button>
            </div>
            <div class="comment-body">${esc(it.body)}</div>
          </div>
        `).join('');
      }
      async function add() {
        const text = (body.value || '').trim();
        if (!text) return;
        submit.disabled = true;
        try {
          const r = await fetch(`/api/comments/${kind}/${refId}`, {
            method: 'POST',
            body: new URLSearchParams({ body: text }),
          });
          if (!r.ok) throw new Error();
          body.value = '';
          await load();
          if (window.top?.toast) window.top.toast({ msg: '메모 추가됨', kind: 'success' });
        } catch (_) {
          if (window.top?.toast) window.top.toast({ msg: '저장 실패', kind: 'error' });
        } finally {
          submit.disabled = false;
        }
      }
      submit?.addEventListener('click', add);
      body?.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault(); add();
        }
      });
      list?.addEventListener('click', async (e) => {
        const btn = e.target.closest('.comment-del');
        if (!btn) return;
        if (!(await appConfirm('이 메모를 삭제할까요?', { danger: true, okLabel: '삭제' }))) return;
        try {
          await fetch(`/api/comments/${btn.dataset.id}`, { method: 'DELETE' });
          load();
        } catch (_) {}
      });
      load();
    })();
