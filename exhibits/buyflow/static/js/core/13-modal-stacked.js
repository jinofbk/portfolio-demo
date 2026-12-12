// 13-modal-stacked.js — Stacked 모달(동적 dialog)·품목 상세 모달
// app.js 분할본 (원본 824-1153행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // --- Stacked 모달 — 동적 <dialog> 생성으로 기존 모달 위에 쌓음 ---
    // editModal 을 재활용하면 부모 폼/페이지가 사라져 입력/스크롤 위치 등을
    // 잃으므로, 별도 <dialog> 를 동적으로 만들어 stack. ESC 또는 backdrop
    // 클릭으로 닫힘. iframe 안에서도 window.top.openStackedModal(url) 로 호출
    // 가능 — 세금계산서 상세 모달 안에서 발주/구매 링크 등 중첩 진입에 활용.
    window.openStackedModal = function (url, title) {
      const dlg = document.createElement('dialog');
      dlg.className = 'edit-modal';
      const hd = document.createElement('header');
      hd.className = 'modal-header';
      const titleEl = document.createElement('span');
      titleEl.className = 'modal-title';
      titleEl.textContent = title || '상세';
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'modal-close';
      closeBtn.setAttribute('aria-label', '닫기');
      closeBtn.title = '닫기 (ESC)';
      closeBtn.textContent = '×';
      hd.appendChild(titleEl);
      hd.appendChild(closeBtn);
      dlg.appendChild(hd);
      const iframe = document.createElement('iframe');
      iframe.src = url;
      dlg.appendChild(iframe);
      document.body.appendChild(dlg);
      attachBackdropClose(dlg);
      dlg.addEventListener('close', () => dlg.remove());
      enableModalUx(dlg);
      dlg.showModal();
      return dlg;
    };

    // --- 발주/구매 라인의 "품목 상세" 클릭 → /items/lookup 모달 ---
    // 기존 openItemDetailModal — 같은 stacked 패턴, 라벨만 품목 상세로 고정.
    function openItemDetailModal(name) {
      const url = '/items/lookup?name=' + encodeURIComponent(name) + '&embed=1';
      window.openStackedModal(url, '품목 상세 — ' + name);
    }

    // 모든 .edit-modal 에 드래그·닫기·iframe 타이틀 sync 동작을 붙인다.
    function enableModalUx(dlg) {
      if (dlg.dataset.uxReady) return;
      dlg.dataset.uxReady = '1';
      const header = dlg.querySelector('.modal-header');
      const closeBtn = dlg.querySelector('.modal-close');
      const titleEl = dlg.querySelector('.modal-title');
      const iframe = dlg.querySelector('iframe');
      // 안쪽 화면에 저장 안 한 변경이 있으면(그 화면이 beforeunload 로 막으면) 닫기 전에 묻는다.
      // 전에는 말없이 닫히고, 다음에 다른 것을 열 때 엉뚱하게 '나가겠습니까?' 가 떴다 (11/21 마구 눌러 보기로 찾음)
      const isDirty = () => {
        try {
          const w = iframe && iframe.contentWindow;
          if (!w || w.__leaveOk) return false;
          const ev = new w.Event('beforeunload', { cancelable: true });
          w.dispatchEvent(ev);
          return ev.defaultPrevented;
        } catch (_) { return false; }
      };
      // 닫기 요청 — ×·Esc·바깥 클릭·모달 안 [취소]·모달 안 Esc(11-modal.js) 가 모두 이걸 부른다 (12/11).
      // 질문은 앱 확인창(appConfirm) — 브라우저 confirm 은 다크 모드에서도 하얗게 떴다.
      let asking = false;
      const requestClose = async () => {
        if (asking) return;
        if (isDirty()) {
          asking = true;
          const ok = await window.appConfirm('저장하지 않은 변경이 있습니다. 닫을까요?', { danger: true, okLabel: '닫기' });
          asking = false;
          if (!ok) return;
          try { iframe.contentWindow.__leaveOk = true; } catch (_) {}  // 버리기로 했으니 이 화면이 치워질 때 또 묻지 않게
        }
        dlg.close();
      };
      dlg._requestClose = requestClose;
      if (closeBtn) closeBtn.addEventListener('click', requestClose);
      // Esc·폰 뒤로가기 — 변경 없으면 브라우저 기본대로 닫히게 두고, 있으면 막고 물어본다
      dlg.addEventListener('cancel', (e) => { if (isDirty()) { e.preventDefault(); requestClose(); } });
      // iframe 안 폼이 로드되면 첫 텍스트 input 에 자동 focus → 키보드로 바로 입력.
      // 키보드 트랩은 <dialog> 의 native 동작이 이미 모달 외부로 못 가게 해 줌.
      if (iframe) {
        iframe.addEventListener('load', () => {
          try {
            const doc = iframe.contentDocument;
            if (!doc) return;
            const first = doc.querySelector(
              'input:not([type="hidden"]):not([readonly]):not([disabled]), select, textarea'
            );
            // 폰(터치)에서는 안 잡는다 — 창이 뜨자마자 키보드가 올라와 화면을 가렸다 (11/21 사용자)
            if (first && !matchMedia('(pointer: coarse)').matches) setTimeout(() => first.focus(), 50);
          } catch (_) { /* cross-origin 무시 */ }
        });
      }
      if (header) {
        // 드래그 — 헤더 mousedown 시 dialog 의 left/top 를 명시해 freeze 후 이동.
        let dx = 0, dy = 0, startX = 0, startY = 0, dragging = false;
        header.addEventListener('mousedown', (e) => {
          if (e.target.closest('.modal-close')) return;
          dragging = true;
          startX = e.clientX; startY = e.clientY;
          const r = dlg.getBoundingClientRect();
          dx = r.left; dy = r.top;
          dlg.style.margin = '0';
          dlg.style.left = dx + 'px';
          dlg.style.top  = dy + 'px';
          header.classList.add('is-dragging');
          e.preventDefault();
        });
        // document 레벨 리스너는 dialog 가 DOM 에서 제거되면 반드시 해제 —
        // 모달을 여닫을 때마다 죽은 dialog 클로저가 누적되어 mousemove 마다
        // 전부 실행되던 누수 방지.
        const onMove = (e) => {
          if (!dragging) return;
          dlg.style.left = (dx + e.clientX - startX) + 'px';
          dlg.style.top  = (dy + e.clientY - startY) + 'px';
        };
        const onUp = () => {
          if (!dragging) return;
          dragging = false;
          header.classList.remove('is-dragging');
        };
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
        const cleanup = () => {
          document.removeEventListener('mousemove', onMove);
          document.removeEventListener('mouseup', onUp);
        };
        dlg.addEventListener('close', () => {
          // 닫힌 뒤 DOM 에서 제거되는 스택 모달이면 해제. (남아 있는 정적
          // dialog 는 다시 열 수 있으므로 유지.)
          setTimeout(() => { if (!dlg.isConnected) cleanup(); }, 1000);
        });
      }
      // iframe 의 <title> 을 모달 헤더에 반영. 폼 페이지마다 자동 동기.
      if (iframe && titleEl) {
        iframe.addEventListener('load', () => {
          try {
            const t = iframe.contentDocument?.title || '';
            if (t) {
              // "발주서 수정 · buyflow" → "발주서 수정"
              titleEl.textContent = t.split('·')[0].trim();
            }
          } catch (_) { /* cross-origin 등 무시 */ }
        });
      }
      // iframe content 높이 자동 측정 — 모달 height: auto 와 함께 동작.
      // load 시 한 번 + ResizeObserver 로 동적 변화(라인 추가/삭제 등) 반영.
      // dialog 의 max-height(70vh) 까지만 늘어나고 그 이후는 iframe 안 스크롤.
      if (iframe) {
        const applyHeight = () => {
          try {
            const doc = iframe.contentDocument;
            if (!doc) return;
            // 사용자가 그립으로 크기를 조절한 뒤에는 콘텐츠 높이 추적을 멈추고
            // 모달 크기에 iframe 을 맞춘다 — 안 그러면 ResizeObserver 가
            // 사용자가 늘린 높이를 콘텐츠 높이로 계속 되돌린다.
            {
              const dlgEl = iframe.closest('dialog');
              if (dlgEl && dlgEl.dataset.userSized) {
                const hd = dlgEl.querySelector('.modal-header');
                iframe.style.height =
                  (dlgEl.clientHeight - (hd ? hd.offsetHeight : 36) - 4) + 'px';
                return;
              }
            }
            // body 의 실제 콘텐츠 박스 높이. scrollHeight 는 sticky/absolute
            // 등 in-flow 요소를 포함한 컨테이너 전체 높이를 반환.
            const h = Math.max(
              doc.body?.scrollHeight || 0,
              doc.documentElement?.scrollHeight || 0,
            );
            if (h > 0) {
              // JS 측에서도 추가 cap — viewport 65% 까지. CSS max-height 70vh 와
              // 함께 모달이 콘텐츠 길이와 무관하게 너무 커지지 않도록.
              const cap = Math.floor(window.innerHeight * 0.78);
              const iframeH = Math.min(h + 2, cap);
              iframe.style.height = iframeH + 'px';
              // dialog 의 height 도 JS 가 직접 박음. CSS 의 display:block 만으로는
              // 일부 환경에서 children 자연 합이 아닌 max-height 까지 차오르는
              // 케이스가 있어(UA default, resize:both 와의 cascade 등), inline
              // style 로 못 박는 게 가장 확실.
              const dlgEl = iframe.closest('dialog');
              if (dlgEl) {
                const headerEl = dlgEl.querySelector('.modal-header');
                const headerH = headerEl ? headerEl.offsetHeight : 36;
                dlgEl.style.height = (iframeH + headerH + 4) + 'px';
              }
              // 진단용 — ?modaldebug 쿼리 또는 localStorage.modalDebug=1 일 때만
              if (window.__modalDebug) {
                const dlg = iframe.closest('dialog');
                console.log('[modal] outer sizes', {
                  dialogTag: dlg?.id || dlg?.className,
                  dialogOffsetH: dlg?.offsetHeight,
                  dialogClientH: dlg?.clientHeight,
                  dialogStyleH: dlg?.style.height,
                  dialogComputedH: dlg ? getComputedStyle(dlg).height : null,
                  dialogComputedMaxH: dlg ? getComputedStyle(dlg).maxHeight : null,
                  iframeOffsetH: iframe.offsetHeight,
                  iframeStyleH: iframe.style.height,
                  iframeComputedFlex: getComputedStyle(iframe).flex,
                  winInnerH: window.innerHeight,
                });
              }
              if (window.__modalDebug) {
                // body 의 모든 직접 자식 + main 의 모든 직접 자식 의 bottom 위치를
                // 측정해 어떤 element 가 끝까지 내려가 있는지 정확히 본다.
                const bodyRect = doc.body.getBoundingClientRect();
                const childInfo = (el) => [...el.children].map((c) => {
                  const r = c.getBoundingClientRect();
                  return {
                    tag: c.tagName + (c.className ? '.' + c.className.split(' ').join('.') : ''),
                    top: Math.round(r.top - bodyRect.top),
                    bottom: Math.round(r.bottom - bodyRect.top),
                    h: Math.round(r.height),
                  };
                });
                console.log('[modal] applyHeight', {
                  iframeSet: iframe.style.height,
                  bodyH: doc.body?.scrollHeight,
                  htmlH: doc.documentElement?.scrollHeight,
                  shellH: doc.querySelector('.shell')?.offsetHeight,
                  mainH: doc.querySelector('main')?.offsetHeight,
                  bodyClass: doc.body?.className,
                  formHead: getComputedStyle(doc.querySelector('.form-head') || doc.body).display,
                });
                console.table(childInfo(doc.body));
                const mainEl = doc.querySelector('main');
                if (mainEl) console.table(childInfo(mainEl));
                const formEl = doc.querySelector('form');
                if (formEl) console.table(childInfo(formEl));
              }
            }
          } catch (_) { /* cross-origin 등 무시 */ }
        };
        dlg.__applyHeight = applyHeight;
        iframe.addEventListener('load', () => {
          applyHeight();
          try {
            const doc = iframe.contentDocument;
            if (!doc || !window.ResizeObserver) return;
            const ro = new ResizeObserver(applyHeight);
            ro.observe(doc.body);
            // iframe 이 다음에 load 될 때 이전 observer 해제.
            iframe.addEventListener('load', () => ro.disconnect(), { once: true });
          } catch (_) {}
        });
      }
      // ─ 크기 조절 그립 — 우하단 모서리 + 오른쪽·아래 가장자리 ─
      // 네이티브 resize 는 iframe 이 핸들을 가리고, 콘텐츠 높이 자동 추적과
      // 싸워서 쓸 수 없음 — 커스텀 그립으로 대체. 더블클릭 = 기본 크기 복귀.
      {
        const fitIframe = () => {
          if (!iframe) return;
          const hd = dlg.querySelector('.modal-header');
          iframe.style.height =
            (dlg.clientHeight - (hd ? hd.offsetHeight : 36) - 4) + 'px';
        };
        const mkGrip = (cls, useW, useH) => {
          const g = document.createElement('div');
          g.className = 'modal-grip ' + cls;
          g.title = '드래그로 크기 조절 · 더블클릭 = 기본 크기';
          g.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            const r = dlg.getBoundingClientRect();
            const sx = e.clientX, sy = e.clientY, sw = r.width, sh = r.height;
            // 중앙 정렬(margin:auto) 상태에서 크기를 바꾸면 다시 가운데로
            // 재배치되며 튐 — 현재 위치를 고정하고 시작.
            dlg.style.margin = '0';
            dlg.style.left = r.left + 'px';
            dlg.style.top = r.top + 'px';
            dlg.dataset.userSized = '1';
            dlg.style.maxHeight = '96vh';
            if (iframe) iframe.style.pointerEvents = 'none';
            g.setPointerCapture(e.pointerId);
            const move = (ev) => {
              if (useW) {
                dlg.style.width = Math.max(480,
                  Math.min(window.innerWidth * 0.98, sw + ev.clientX - sx)) + 'px';
              }
              if (useH) {
                dlg.style.height = Math.max(240,
                  Math.min(window.innerHeight * 0.96, sh + ev.clientY - sy)) + 'px';
              }
              fitIframe();
            };
            const up = () => {
              g.removeEventListener('pointermove', move);
              if (iframe) iframe.style.pointerEvents = '';
              fitIframe();
            };
            g.addEventListener('pointermove', move);
            g.addEventListener('pointerup', up, { once: true });
          });
          g.addEventListener('dblclick', () => {
            delete dlg.dataset.userSized;
            dlg.style.width = '';
            dlg.style.height = '';
            dlg.style.maxHeight = '';
            if (iframe) iframe.style.height = '';
            if (dlg.__applyHeight) dlg.__applyHeight();
          });
          dlg.appendChild(g);
        };
        mkGrip('modal-grip-se', true, true);
        mkGrip('modal-grip-e', true, false);
        mkGrip('modal-grip-s', false, true);
      }
      // 닫힐 때 inline style(드래그 위치 + resize 한 크기) 리셋 — 다음 열 때
      // CSS 의 기본 크기로 시작. '마지막 형태 기억' 동작 제거.
      dlg.addEventListener('close', () => {
        dlg.style.left = '';
        dlg.style.top = '';
        dlg.style.margin = '';
        dlg.style.width = '';
        dlg.style.height = '';
        dlg.style.maxHeight = '';
        delete dlg.dataset.userSized;
        if (iframe) iframe.style.height = '';
      });
    }
    // 페이지에 정적으로 둔 edit-modal 도 UX 활성화
    if (editModal) enableModalUx(editModal);
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('.item-detail-link');
      if (!trigger) return;
      e.preventDefault();
      const cell = trigger.closest('td, .item-cell');
      const input = cell?.querySelector('input[name="line_item"]');
      const name = (input?.value || '').trim();
      if (!name) { notify('먼저 품목명을 입력하세요.', 'warning'); return; }
      openItemDetailModal(name);
    });
    if (editFrame) {
      editFrame.addEventListener('load', () => {
        // 콘텐츠 로드 완료 — iframe fade-in
        editFrame.classList.remove('is-loading');
        if (modalInitialLoad) { modalInitialLoad = false; return; }
        // 폼 저장 또는 취소로 페이지 이동 → 모달 닫고 목록 새로고침
        // reload 직전 흰 overlay 박아 깜빡임(모달 사라지고 옛 페이지가 잠깐 보이는 현상) 방지.
        reloadKeepScroll();
      });
    }
    // 모달 backdrop 클릭으로 닫기 — 단, 우측 하단 리사이즈 핸들(::webkit-resizer)
    // 드래그 시 mousedown/mouseup 도 target === dialog 로 잡혀 닫히는 버그가
    // 있어, mousedown 과 click 좌표 차이가 작을 때만 닫는다.
    function attachBackdropClose(dlg) {
      let downX = 0, downY = 0;
      dlg.addEventListener('mousedown', (e) => {
        downX = e.clientX; downY = e.clientY;
      });
      dlg.addEventListener('click', (e) => {
        if (e.target !== dlg) return;
        // 4px 이상 움직였으면 드래그(리사이즈) 로 보고 무시
        if (Math.abs(e.clientX - downX) > 4 || Math.abs(e.clientY - downY) > 4) return;
        // ×·Esc 와 같은 '저장 안 한 변경' 검사 — 전엔 바깥 클릭은 묻지 않고 닫았다 (12/11)
        if (dlg._requestClose) dlg._requestClose(); else dlg.close();
      });
    }
    if (editModal) attachBackdropClose(editModal);
