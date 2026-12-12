// 04-dialog.js — 앱 다이얼로그 — native alert/confirm/prompt 대체
// app.js 분할본 (원본 169-238행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // --- 앱 스타일 다이얼로그 — native alert/confirm/prompt 대체 ---------------
    // appAlert(msg)              → Promise<void>
    // appConfirm(msg)            → Promise<boolean>
    // appConfirm(msg, {danger: true, okLabel: '삭제'}) — 지우기·끊기처럼 되돌리기 어려운 것: [확인] 이 위험색,
    //                              처음 포커스는 [취소] (Enter 한 번에 지워지지 않게)
    // appConfirm(msg, {okLabel: '팀 공유', cancelLabel: '개인용'}) — 둘 중 고르기 (Esc = cancel 쪽)
    // appPrompt(msg, defaultVal) → Promise<string|null>  (취소면 null)
    // 사용처는 async 핸들러에서 await 로 호출. Esc = 취소, Enter = 확인.
    function _appDialog(mode, msg, defaultVal, opts = {}) {
      return new Promise((resolve) => {
        const dlg = document.createElement('dialog');
        dlg.className = 'app-msg-dialog';
        const body = document.createElement('div');
        body.className = 'amd-msg';
        body.textContent = msg || '';
        dlg.appendChild(body);
        let input = null;
        if (mode === 'prompt') {
          input = document.createElement('input');
          input.type = 'text';
          input.className = 'amd-input';
          input.value = defaultVal || '';
          dlg.appendChild(input);
        }
        const foot = document.createElement('div');
        foot.className = 'amd-actions';
        const mkBtn = (label, cls) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'btn ' + cls;
          b.textContent = label;
          foot.appendChild(b);
          return b;
        };
        let cancelBtn = null;
        if (mode !== 'alert') cancelBtn = mkBtn(opts.cancelLabel || '취소', 'ghost');
        const okBtn = mkBtn(opts.okLabel || '확인', opts.danger ? 'danger' : '');
        dlg.appendChild(foot);
        document.body.appendChild(dlg);

        let settled = false;
        const finish = (val) => {
          if (settled) return;
          settled = true;
          try { dlg.close(); } catch (_) {}
          dlg.remove();
          resolve(val);
        };
        const okValue = () => (
          mode === 'confirm' ? true : mode === 'prompt' ? input.value : undefined
        );
        okBtn.addEventListener('click', () => finish(okValue()));
        if (cancelBtn) {
          cancelBtn.addEventListener('click', () =>
            finish(mode === 'confirm' ? false : null));
        }
        // Esc(cancel 이벤트)·바깥 close = 취소와 동일하게 처리.
        dlg.addEventListener('close', () => finish(
          mode === 'confirm' ? false : mode === 'prompt' ? null : undefined));
        if (input) {
          input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') { e.preventDefault(); finish(input.value); }
          });
        }
        dlg.showModal();
        (input || (opts.danger && cancelBtn) || okBtn).focus();
        if (input) input.select();
      });
    }
    window.appAlert = (msg) => _appDialog('alert', msg);
    window.appConfirm = (msg, opts) => _appDialog('confirm', msg, '', opts || {});
    window.appPrompt = (msg, defaultVal) => _appDialog('prompt', msg, defaultVal);

    // --- 폼 제출 전 확인 — onsubmit="return confirm(...)" 대신 ---------------
    // <form data-confirm="이 품목을 삭제할까요?" data-confirm-danger="삭제">  (danger 값 = [확인] 단추 글자, 비우면 '확인')
    // 제출 단추에 data-confirm 을 달면 그 단추로 낼 때만 묻는다.
    // 캡처 단계라 폼의 다른 submit 처리기보다 먼저 묻고, '확인'이면 같은 단추로 다시 제출한다.
    document.addEventListener('submit', async (e) => {
      const form = e.target;
      if (form.__confirmed) { form.__confirmed = false; return; }
      const btn = e.submitter && e.submitter.dataset.confirm != null ? e.submitter : null;
      const src = btn || (form.dataset.confirm != null ? form : null);
      if (!src) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const dangerLabel = src.dataset.confirmDanger;
      const ok = await window.appConfirm(src.dataset.confirm,
        dangerLabel != null ? { danger: true, okLabel: dangerLabel || '확인' } : {});
      if (!ok) return;
      form.__confirmed = true;
      if (e.submitter) form.requestSubmit(e.submitter); else form.requestSubmit();
    }, true);
