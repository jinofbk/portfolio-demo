// 11-modal.js — 행 링크(a.row-link) → 같은 페이지 모달 수정 폼
// app.js 분할본 (원본 693-782행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // --- 행 링크(a.row-link) 클릭 → 같은 페이지 안 모달에서 수정 폼 ---
    // embed 모드에선 edit-modal 자체가 없으므로 가드 한다.
    const editModal = document.getElementById('edit-modal');
    const editFrame = document.getElementById('edit-frame');
    let modalInitialLoad = false;
    // 모달 열기 직전 inline style 초기화 — close 이벤트가 안 fire 되는
    // 경로(폼 submit → location.reload 등)에서 user resize 값이 남는 걸 방지.
    function resetModalInlineStyles() {
      if (!editModal) return;
      editModal.style.left = '';
      editModal.style.top = '';
      editModal.style.margin = '';
      editModal.style.width = '';
      editModal.style.height = '';
      if (editFrame) editFrame.style.height = '';
      editModal.classList.remove('is-rising');
    }
    // iframe 안에서 .cancel-link 클릭 시 — iframe navigate(→ 부모 reload)
    // 대신 부모 모달만 닫는다. reload 도중 부모 화면이 잠깐 보이는 깜빡임 방지.
    // 풀페이지(부모 == 자기 자신) 에선 default a 동작 그대로(목록으로 이동).
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a.cancel-link');
      if (!link) return;
      if (window.frameElement) {
        const dlg = window.frameElement.closest('dialog');
        if (dlg) {
          e.preventDefault();
          // ×·Esc 와 같은 '저장 안 한 변경' 검사 (부모 13-modal-stacked.js 가 dialog 에 걸어 둔 것, 12/11)
          if (dlg._requestClose) dlg._requestClose(); else dlg.close();
        }
      }
    });
    // 모달 안(iframe)에서 누른 Esc → 부모 모달 닫기. 모달이 열리면 iframe 첫 입력칸이 포커스를 가져가
    // Esc 가 부모 dialog 에 안 닿아 안 닫혔다 (12/11 스모크 시험). window 에 걸어 document 의 다른
    // Esc 처리(자동완성 18·필터 줄 14·칸 고치기 07)가 먼저 돌고, 그쪽이 쓴 Esc(preventDefault)는 건너뛴다.
    if (window.frameElement) {
      window.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || e.defaultPrevented || e.isComposing || e.repeat) return;
        if (document.querySelector('dialog[open]')) return;  // 안쪽 확인창은 자기가 Esc 로 닫힘
        let dlg = null;
        try { dlg = window.frameElement.closest('dialog'); } catch (_) { return; }
        if (!dlg || !dlg.open || !dlg._requestClose) return;  // 수정·쌓는 모달만 (13-modal-stacked.js)
        e.preventDefault();
        dlg._requestClose();
      });
    }
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a.row-link, a.modal-link');
      if (!a) return;
      // 새 탭/다운로드 링크는 모달로 가로채지 않는다 — PDF 뷰어 같은
      // 비 HTML 콘텐츠를 iframe 모달에 넣으면 높이 계산이 안 됨.
      if (a.getAttribute('target') || a.hasAttribute('download')) return;
      const href = a.getAttribute('href');
      // 폰: 발주 번호는 무거운 수정 폼(자동완성 2천여 개) 대신 상세 화면으로. 수정은 상세의 [수정] 버튼.
      // 구매서도 같음 — 폰 카드를 누르면 수정 모달이 떠 상세로 갈 길이 없었다 (2026-11-07)
      // 전시관: 주소 앞에 전시물 경로가 붙으므로 끝부분만 맞춘다
      const docEdit = href.match(/\/(orders|purchases)\/(\d+)\/edit$/);
      if (docEdit && matchMedia('(max-width: 760px), ((pointer: coarse) and (max-height: 500px))').matches) {
        e.preventDefault();
        window.top.location.href = href.replace(/\/edit$/, '');
        return;
      }
      // 이미 쿼리가 있으면 & 로 잇는다 — '?a=1?embed=1' 로 깨지지 않게.
      const url = href + (href.includes('?') ? '&' : '?') + 'embed=1';
      // iframe(embed) 안에서 클릭한 경우 — 부모의 stacked modal 로 띄움.
      // (editModal 은 부모에만 있고, iframe 안에서 자기 자신을 src 변경하면
      // 현재 모달 내용이 사라짐.)
      if (window.top !== window && window.top.openStackedModal) {
        e.preventDefault();
        const label = (a.textContent || '').trim().slice(0, 40);
        window.top.openStackedModal(url, label || '상세');
        return;
      }
      if (!editModal || !editFrame) return;
      e.preventDefault();
      modalInitialLoad = true;
      resetModalInlineStyles();
      // 모든 모달에 슬라이드업+페이드 애니메이션 적용 (신규/수정 구분 없이).
      editModal.classList.add('is-rising');
      // iframe 콘텐츠 로드 전엔 보이지 않게 — 이전 src 의 잔여 콘텐츠 노출 방지.
      editFrame.classList.add('is-loading');
      editFrame.src = url;
      editModal.showModal();
    });
    // iframe 페이지가 "모달을 유지한 채" 자기 자신을 reload 해야 할 때
    // (발주서 인쇄 미리보기의 편집 취소·저장 등) 호출하는 헬퍼.
    // #edit-frame 의 load 핸들러는 예고 없는 load = 폼 제출 완료로 간주해
    // 모달을 닫아 버리므로, reload 직전에 이 함수로 예고해 둔다.
    // 호출 iframe 이 #edit-frame 일 때만 동작 — stacked modal 의 iframe 이
    // 플래그를 세우면 이후 진짜 폼 제출이 무시되는 오작동이 나기 때문.
    window.keepModalOnNextLoad = function (frameEl) {
      if (!editFrame || !frameEl || frameEl !== editFrame) return false;
      modalInitialLoad = true;
      return true;
    };
    // 페이지별 inline 스크립트에서 직접 모달을 띄울 때 쓰는 헬퍼.
    // modalInitialLoad 플래그를 같이 set 하지 않으면 iframe load 이벤트가
    // location.reload() 를 트리거해 모달이 즉시 닫힘.
    window.openEditModal = function (url) {
      if (!editModal || !editFrame) return false;
      modalInitialLoad = true;
      resetModalInlineStyles();
      editModal.classList.add('is-rising');
      editFrame.classList.add('is-loading');
      editFrame.src = url;
      editModal.showModal();
      return true;
    };
