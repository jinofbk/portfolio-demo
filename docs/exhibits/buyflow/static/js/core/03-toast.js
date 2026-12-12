// 03-toast.js — 토스트 알림
// app.js 분할본 (원본 118-168행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // --- 토스트 알림 ---
    // 사용: window.toast('저장됨')                                    — info(2.4s)
    //       window.toast({msg:'삭제됨', kind:'success'})              — success
    //       window.toast({msg:'에러', kind:'error', duration:5000})   — 5초
    //       window.toast({msg:'삭제됨', undo: () => fetch(...)})      — undo 버튼
    // iframe 안에선 window.top.toast(...) 호출 — 부모 페이지 위에 표시.
    window.toast = function (arg) {
      const stack = document.getElementById('toast-stack');
      if (!stack) return;
      const opts = typeof arg === 'string' ? { msg: arg } : (arg || {});
      const msg = opts.msg || '';
      const kind = opts.kind || 'info';                       // info | success | warning | error
      const duration = opts.duration ?? (opts.undo ? 30000 : kind === 'error' ? 5000 : 2400);
      const el = document.createElement('div');
      el.className = 'toast toast-' + kind;
      el.setAttribute('role', kind === 'error' ? 'alert' : 'status');
      const text = document.createElement('span');
      text.className = 'toast-msg';
      text.textContent = msg;
      el.appendChild(text);
      if (opts.undo) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'toast-undo';
        btn.textContent = '되돌리기';
        btn.addEventListener('click', () => {
          try { opts.undo(); } catch (_) {}
          dismiss();
        });
        el.appendChild(btn);
      }
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'toast-close';
      close.setAttribute('aria-label', '닫기');
      close.textContent = '×';
      close.addEventListener('click', dismiss);
      el.appendChild(close);
      stack.appendChild(el);
      // enter 애니메이션 트리거
      requestAnimationFrame(() => el.classList.add('is-in'));
      let timer = setTimeout(dismiss, duration);
      function dismiss() {
        clearTimeout(timer);
        el.classList.remove('is-in');
        el.classList.add('is-out');
        setTimeout(() => el.remove(), 200);
      }
      return { dismiss };
    };

    // --- 짧은 안내·실패 알림 — 브라우저 alert() 대신 (DESIGN.md 1-6절) ---
    // notify('구매서를 먼저 선택하세요.', 'warning') / notify('저장 실패')  ← kind 기본 'error'
    // 모달 안(iframe)이어도 부모 화면 토스트로 뜬다. 토스트 자리가 없는 화면이면 앱 알림창으로.
    window.notify = function (msg, kind = 'error') {
      let t = null;
      try { t = window.top; } catch (_) {}
      if (t && t.toast && t.document.getElementById('toast-stack')) { t.toast({ msg, kind }); return; }
      if (window.appAlert) window.appAlert(msg); else alert(msg);
    };
