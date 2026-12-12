// 18-autocomplete.js — 커스텀 자동완성 팝업 (list= 를 대체)
// app.js 분할본 (원본 1776-1993행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // =========================================================
    // 커스텀 자동완성 — `list="dl-..."` input 을 우리 팝업으로 교체.
    // - 입력 시 같은 datalist 옵션을 부분 일치 검색
    // - 첫 후보가 자동 선택, ↑↓ 로 이동, 엔터/Tab 으로 채움
    // - 엔터는 form submit 대신 다음 input 으로 focus 이동
    // - 한 개만 매칭되든 여러 개든 같은 UX
    // =========================================================
    function acGetCandidates(dlId) {
      const dl = document.getElementById(dlId);
      if (!dl) return [];
      return [...dl.querySelectorAll('option')].map((o) => ({
        value: o.value,
        // option 의 텍스트가 라벨로 잡힘 — 품목의 [모델 · 규격] 같은 부가정보
        sub: (o.textContent || '').trim(),
      }));
    }
    function acSetup(input) {
      if (input.dataset.acReady) return;
      const list = input.getAttribute('list');
      if (list) {
        input.dataset.ac = list;
        input.removeAttribute('list');     // 브라우저 기본 datalist UI 끔
        input.autocomplete = 'off';
      }
      if (!input.dataset.ac) return;
      input.dataset.acReady = '1';
      // 팝업 노드를 body 에 하나 만들어 두고 input 에 매단다.
      const popup = document.createElement('div');
      popup.className = 'ac-popup';
      document.body.appendChild(popup);
      input._acPopup = popup;
    }
    function acEscapeHtml(s) {
      return s.replace(/[&<>"']/g, (c) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[c]));
    }
    function acHighlight(value, query) {
      const safe = acEscapeHtml(value);
      if (!query) return safe;
      const idx = value.toLowerCase().indexOf(query.toLowerCase());
      if (idx < 0) return safe;
      const before = acEscapeHtml(value.slice(0, idx));
      const hit    = acEscapeHtml(value.slice(idx, idx + query.length));
      const after  = acEscapeHtml(value.slice(idx + query.length));
      return `${before}<mark>${hit}</mark>${after}`;
    }
    function acRender(input) {
      const popup = input._acPopup;
      if (!popup) return [];
      const q = input.value.trim();
      const cands = acGetCandidates(input.dataset.ac);
      // 값(코드)뿐 아니라 라벨(품목명·규격 등 option 텍스트)로도 검색 —
      // 품목코드 자동완성에서 '제어함체' 처럼 이름으로 찾을 수 있어야 한다.
      const ql = q.toLowerCase();
      const matches = q
        ? cands.filter((c) => c.value.toLowerCase().includes(ql)
                           || (c.sub || '').toLowerCase().includes(ql))
        : cands.slice(0, 50);   // 빈 입력이면 모든 후보(상위 50개)
      if (!matches.length) {
        // 폰 키보드엔 Tab 이 없다
        const how = matchMedia('(pointer: coarse)').matches ? '그대로 두려면 다른 곳을 누르세요' : '그대로 입력하려면 Tab';
        popup.innerHTML = `<div class="ac-empty">일치하는 후보 없음 — ${how}</div>`;
        popup.classList.add('is-open');
        acPosition(input);
        return [];
      }
      popup.innerHTML = matches.slice(0, 100).map((m, i) => `
        <div class="ac-item ${i === 0 ? 'is-active' : ''}" data-value="${acEscapeHtml(m.value)}">
          <span>${acHighlight(m.value, q)}</span>
          ${m.sub ? `<span class="ac-sub">${acHighlight(m.sub, q)}</span>` : ''}
        </div>
      `).join('');
      popup.classList.add('is-open');
      acPosition(input);
      return matches;
    }
    function acPosition(input) {
      const popup = input._acPopup;
      if (!popup) return;
      const r = input.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      popup.style.minWidth = r.width + 'px';
      popup.style.maxWidth = Math.max(180, vw - 16) + 'px';
      popup.style.top = (r.bottom + window.scrollY + 2) + 'px';
      // 기본은 입력칸 왼쪽 모서리 기준으로 오른쪽 확장.
      // 실제 폭을 잰 뒤 화면 오른쪽을 넘치면 입력칸 오른쪽 모서리에
      // 맞춰 왼쪽으로 펼친다. (모달 오른쪽 열에서 가로 스크롤 방지)
      popup.style.left = (r.left + window.scrollX) + 'px';
      const w = popup.offsetWidth;
      let left = r.left;
      if (left + w > vw - 8) left = r.right - w;
      if (left < 8) left = 8;
      popup.style.left = (left + window.scrollX) + 'px';
    }
    function acClose(input) {
      const popup = input._acPopup;
      if (popup) popup.classList.remove('is-open');
    }
    function acPick(input, value) {
      input.value = value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      acClose(input);
      // 필터 칸이면 고른 즉시 칩으로 바꾼다 — 예전엔 값만 채워져서 엔터를
      // 한 번 더 눌러야 했다. 목록에서 정확한 값을 이미 골랐으므로
      // handleFilterInputEnter 의 후보 재매칭(다중 매칭 시 선택 모달)은 건너뛴다.
      if (input.dataset.filterInput && typeof addFilterChip === 'function') {
        addFilterChip(input.dataset.filterInput, value);
        input.value = '';
      }
    }
    function acFocusNext(input) {
      const form = input.closest('form');
      if (!form) return;
      const tabbables = [...form.querySelectorAll(
        'input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]):not([type="file"]), select, textarea, button'
      )].filter((el) => !el.disabled && el.offsetParent !== null && el.tabIndex !== -1);
      const i = tabbables.indexOf(input);
      if (i >= 0 && i + 1 < tabbables.length) tabbables[i + 1].focus();
    }
    // focus / 입력 시점에 setup → 첫 보이는 후보 팝업
    document.addEventListener('focusin', (e) => {
      const t = e.target;
      if (t.matches('input[list], input[data-ac]')) {
        acSetup(t);
        if (t.dataset.ac) acRender(t);
      }
    });
    document.addEventListener('input', (e) => {
      if (e.target.matches('input[data-ac]')) acRender(e.target);
    });
    document.addEventListener('focusout', (e) => {
      if (e.target.matches('input[data-ac]')) {
        // 클릭/탭 처리가 먼저 이뤄지도록 살짝 지연
        setTimeout(() => acClose(e.target), 150);
      }
    });
    // 팝업 항목 클릭
    document.addEventListener('mousedown', (e) => {
      const item = e.target.closest('.ac-item');
      if (!item) return;
      e.preventDefault();   // input blur 방지
      const popup = item.closest('.ac-popup');
      const input = [...document.querySelectorAll('input[data-ac]')]
        .find((inp) => inp._acPopup === popup);
      if (input) acPick(input, item.dataset.value);
    });

    // 키보드 처리 — input[data-ac] 안에서 ↑↓ / Enter / Tab / Esc
    document.addEventListener('keydown', (e) => {
      const t = e.target;
      const isAc = t.matches && t.matches('input[data-ac]');
      const popup = isAc ? t._acPopup : null;
      const open = popup && popup.classList.contains('is-open');
      if (isAc && open) {
        const items = [...popup.querySelectorAll('.ac-item')];
        const idx = items.findIndex((i) => i.classList.contains('is-active'));
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          if (!items.length) return;
          items[idx]?.classList.remove('is-active');
          const ni = (idx + 1 + items.length) % items.length;
          items[ni].classList.add('is-active');
          items[ni].scrollIntoView({ block: 'nearest' });
          return;
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          if (!items.length) return;
          items[idx]?.classList.remove('is-active');
          const ni = (idx - 1 + items.length) % items.length;
          items[ni].classList.add('is-active');
          items[ni].scrollIntoView({ block: 'nearest' });
          return;
        }
        if (e.key === 'Escape') { e.preventDefault(); acClose(t); return; }
        if (e.key === 'Enter') {
          e.preventDefault();
          // 필터 input 이면 칩 추가 로직으로 위임.
          if (t.matches('[data-filter-input]')) {
            handleFilterInputEnter(t);
            return;
          }
          const active = items.find((i) => i.classList.contains('is-active'));
          if (active) acPick(t, active.dataset.value);
          else acClose(t);
          acFocusNext(t);
          return;
        }
        if (e.key === 'Tab') {
          // Tab 은 기본 동작(다음 필드) 유지하되, 활성 후보가 있고 부분 입력이면 자동 채움
          const active = items.find((i) => i.classList.contains('is-active'));
          if (active && t.value.trim() && t.value !== active.dataset.value) {
            acPick(t, active.dataset.value);
          } else acClose(t);
          return;
        }
      }

      // 일반 input(자동완성 아님) 의 enter — form 에 `data-no-enter-submit`
      // 속성이 있을 때만 가로챈다. 발주서·구매서 폼에 그 속성을 두므로,
      // 그 안의 input 에서 엔터는 submit 대신 다음 필드로 이동. 다른 폼은 영향 없음.
      if (e.key === 'Enter' && t.matches(
        'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="file"]):not([type="search"])'
      )) {
        // 필터 input 이면 칩 추가 로직으로(폼 밖이라 form 속성과 무관).
        if (t.matches('[data-filter-input]')) {
          e.preventDefault();
          handleFilterInputEnter(t);
          return;
        }
        const form = t.closest('form');
        if (form && form.hasAttribute('data-no-enter-submit')) {
          e.preventDefault();
          acFocusNext(t);
        }
      }
    });

    // 스크롤·리사이즈 시 열린 팝업 재배치
    window.addEventListener('scroll', () => {
      document.querySelectorAll('input[data-ac]').forEach((inp) => {
        if (inp._acPopup?.classList.contains('is-open')) acPosition(inp);
      });
    }, true);
