// 12-side-panel.js — 우측 슬라이드 사이드 패널
// app.js 분할본 (원본 783-823행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // --- 사이드 패널 (우측 슬라이드) ---
    // 모달 대안 — 페이지 위에 덮지 않고 우측에서 슬라이드 인. 페이지 작업 흐름이
    // 유지되어야 할 때 사용. 사용: window.openSidePanel(url, title)
    window.openSidePanel = function (url, title) {
      const dlg = document.createElement('dialog');
      dlg.className = 'side-panel';
      const hd = document.createElement('header');
      hd.className = 'side-panel-header';
      const titleEl = document.createElement('span');
      titleEl.className = 'side-panel-title';
      titleEl.textContent = title || '상세';
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'side-panel-close';
      closeBtn.setAttribute('aria-label', '닫기');
      closeBtn.title = '닫기 (ESC)';
      closeBtn.textContent = '×';
      hd.appendChild(titleEl);
      hd.appendChild(closeBtn);
      dlg.appendChild(hd);
      const iframe = document.createElement('iframe');
      iframe.src = url;
      iframe.className = 'side-panel-frame';
      dlg.appendChild(iframe);
      document.body.appendChild(dlg);
      closeBtn.addEventListener('click', () => dlg.close());
      dlg.addEventListener('close', () => dlg.remove());
      // iframe 의 <title> 을 패널 헤더에 sync
      iframe.addEventListener('load', () => {
        try {
          const t = iframe.contentDocument?.title || '';
          if (t) titleEl.textContent = t.split('·')[0].trim();
        } catch (_) {}
      });
      // showModal 대신 show() — backdrop 없이 페이지와 함께 보임
      dlg.show();
      // 진입 애니메이션
      requestAnimationFrame(() => dlg.classList.add('is-in'));
      return dlg;
    };
