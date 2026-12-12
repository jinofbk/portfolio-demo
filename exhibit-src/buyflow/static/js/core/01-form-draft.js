// 01-form-draft.js — 폼 자동 저장(draft) — data-draft-key 폼의 localStorage 복원
// app.js 분할본 (원본 1-77행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
// buyflow 공용 프런트 스크립트 — base.html 인라인에서 분리.
// 토스트/모달/draft/첨부/코멘트/인라인편집/인박스/검색/필터/컬럼설정/단축키.
// base.html 맨 아래(원래 인라인 위치)에서 로드되므로 실행 순서는 분리 전과 동일.
// Jinja 참조 없음 — 서버 값이 필요하면 data-* 속성으로 전달할 것.
    // --- 폼 자동 저장 (draft) ---
    // 사용: form 에 data-draft-key="orders-new" 추가 → 자동으로 모든 입력값
    //       localStorage 에 30초마다 저장 + 입력 즉시(300ms debounce) 저장.
    //       페이지 로드 시 저장된 draft 가 있으면 자동 복원 + 토스트 알림(되돌리기/지우기).
    //       submit 성공(unload) 시 draft 자동 삭제(form 이 navigate 됨).
    window.setupFormDraft = function (form) {
      const key = form?.dataset.draftKey;
      if (!key) return;
      const storageKey = 'draft:' + key;
      // 1) 페이지 진입 시 저장된 draft 있으면 토스트로 알림 — 사용자가 복원/삭제 선택
      try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
        if (saved && saved.values && Object.keys(saved.values).length > 0) {
          const ageMin = Math.round((Date.now() - (saved.ts || 0)) / 60000);
          // 입력값이 이미 채워져 있으면(수정 모드 등) 복원 안 함
          const hasUserInput = [...form.querySelectorAll('input,select,textarea')]
            .some((el) => el.value && el.value !== el.defaultValue);
          if (!hasUserInput && window.top?.toast) {
            window.top.toast({
              msg: `${ageMin}분 전 작성중이던 임시저장 발견`,
              duration: 8000,
              undo: () => restoreDraft(form, saved.values),
            });
          }
        }
      } catch (_) {}
      // 2) 입력 변화 시 debounce 후 저장 + 주기 저장(30s)
      let debounce;
      const save = () => {
        const values = collectFormValues(form);
        try {
          localStorage.setItem(storageKey, JSON.stringify({
            ts: Date.now(), values,
          }));
        } catch (_) {}
      };
      form.addEventListener('input', () => {
        clearTimeout(debounce);
        debounce = setTimeout(save, 300);
      });
      setInterval(save, 30000);
      // 3) submit 성공 시 (navigate 발생) 삭제 — beforeunload 가 호출됨
      form.addEventListener('submit', () => {
        try { localStorage.removeItem(storageKey); } catch (_) {}
      });
    };
    function collectFormValues(form) {
      const out = {};
      [...form.querySelectorAll('input,select,textarea')].forEach((el, i) => {
        if (el.type === 'hidden' || el.type === 'submit' || el.type === 'button') return;
        if (el.type === 'checkbox' || el.type === 'radio') {
          out[(el.name || 'el') + '#' + i] = el.checked;
        } else {
          out[(el.name || 'el') + '#' + i] = el.value;
        }
      });
      return out;
    }
    function restoreDraft(form, values) {
      [...form.querySelectorAll('input,select,textarea')].forEach((el, i) => {
        const k = (el.name || 'el') + '#' + i;
        if (!(k in values)) return;
        if (el.type === 'checkbox' || el.type === 'radio') {
          el.checked = !!values[k];
        } else {
          el.value = values[k];
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
      if (window.top?.toast) window.top.toast({ msg: '임시저장 복원됨', kind: 'success' });
    }
