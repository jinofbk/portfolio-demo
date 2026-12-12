// 17-filters.js — 필터 시스템 — 검색어·다중선택 칩·기간·정렬·행번호
// app.js 분할본 (원본 1476-1775행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // =========================================================
    // 필터 시스템 — 검색어 + 거래처/프로젝트 다중선택 + 기간 + 정렬
    // 모두 클라이언트 사이드. 행에 data-vendor / data-project /
    // data-date / data-amount 속성이 들어 있는 것이 전제.
    // =========================================================
    function selectedValuesForChip(dropdown) {
      return [...dropdown.querySelectorAll('.chip-menu-item input[type="checkbox"]:checked')]
        .map((c) => c.value);
    }
    // 추가된 필터 칩(.filter-input-cell + chip-stack) 의 값 모음.
    function chipStackValues(target) {
      const row = document.querySelector('.filter-row');
      if (!row) return [];
      const stack = row.querySelector(`.chip-stack[data-target="${target}"]`);
      if (!stack) return [];
      return [...stack.querySelectorAll('[data-value]')].map((el) => el.dataset.value);
    }
    function addFilterChip(target, value) {
      value = (value || '').trim();
      if (!value) return;
      const row = document.querySelector('.filter-row');
      if (!row) return;
      const stack = row.querySelector(`.chip-stack[data-target="${target}"]`);
      if (!stack) return;
      // 중복 방지
      if ([...stack.querySelectorAll('[data-value]')]
            .some((el) => el.dataset.value === value)) return;
      const chip = document.createElement('span');
      chip.className = 'filter-chip-tag';
      chip.dataset.value = value;
      const txt = document.createTextNode(value + ' ');
      const x = document.createElement('button');
      x.type = 'button';
      x.className = 'chip-remove';
      x.setAttribute('aria-label', '제거');
      x.textContent = '×';
      chip.appendChild(txt);
      chip.appendChild(x);
      stack.appendChild(chip);
      applyFilters();
      document.dispatchEvent(new CustomEvent('filter-chip-changed',
        { detail: { target, value, op: 'add' } }));
    }
    // 칩 제거 핸들러
    document.addEventListener('click', (e) => {
      const x = e.target.closest('.filter-chip-tag .chip-remove');
      if (!x) return;
      const tag = x.closest('.filter-chip-tag');
      if (!tag) return;
      const target = tag.closest('.chip-stack')?.dataset.target;
      const value = tag.dataset.value;
      tag.remove();
      applyFilters();
      document.dispatchEvent(new CustomEvent('filter-chip-changed',
        { detail: { target, value, op: 'remove' } }));
    });
    // 후보가 여러 개일 때 띄우는 선택 모달
    function showFilterChoiceModal(target, matches, query, sourceInput) {
      const dlg = document.createElement('dialog');
      dlg.className = 'edit-modal filter-choice-modal';
      const hd = document.createElement('header');
      hd.className = 'modal-header';
      const title = document.createElement('span');
      title.className = 'modal-title';
      title.textContent = `"${query}" 와 일치 — 선택`;
      const close = document.createElement('button');
      close.type = 'button'; close.className = 'modal-close';
      close.textContent = '×';
      hd.appendChild(title); hd.appendChild(close);
      dlg.appendChild(hd);
      const list = document.createElement('div');
      list.className = 'filter-choice-list';
      matches.forEach((m, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ac-item' + (i === 0 ? ' is-active' : '');
        btn.dataset.pick = m.value;
        const span = document.createElement('span');
        span.textContent = m.value;
        btn.appendChild(span);
        if (m.sub) {
          const sub = document.createElement('span');
          sub.className = 'ac-sub';
          sub.textContent = m.sub;
          btn.appendChild(sub);
        }
        list.appendChild(btn);
      });
      dlg.appendChild(list);
      document.body.appendChild(dlg);
      attachBackdropClose(dlg);
      dlg.addEventListener('close', () => dlg.remove());
      dlg.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-pick]');
        if (btn) {
          addFilterChip(target, btn.dataset.pick);
          if (sourceInput) sourceInput.value = '';
          dlg.close();
        }
      });
      enableModalUx(dlg);
      dlg.showModal();
    }
    // filter input 의 enter 처리(매치 1=자동 / 다중=모달 / 0=그대로 추가).
    function handleFilterInputEnter(input) {
      const value = input.value.trim();
      if (!value) return;
      const target = input.dataset.filterInput;
      const dlId = input.dataset.ac;
      const cands = dlId ? acGetCandidates(dlId) : [];
      const q = value.toLowerCase();
      const matches = cands.filter(
        (c) => c.value.toLowerCase().includes(q)
            || (c.sub || '').toLowerCase().includes(q));
      acClose(input);
      // 품목명은 부분 일치로 거르므로 친 글자 그대로 칩 ('경광등' 하나로 미니·장방형 다)
      if (target === 'item') {
        addFilterChip(target, value);
        input.value = '';
      } else if (matches.length === 1) {
        addFilterChip(target, matches[0].value);
        input.value = '';
      } else if (matches.length > 1) {
        showFilterChoiceModal(target, matches, value, input);
      } else {
        addFilterChip(target, value);
        input.value = '';
      }
    }
    function applyFilters() {
      const row = document.querySelector('.filter-row');
      if (!row) return;
      const q = (row.querySelector('.search-box input') || {}).value || '';
      const qNorm = q.trim().toLowerCase();
      const tbody = document.querySelector('.list-table tbody');
      if (!tbody) {
        // 표가 없는 카드 그리드 화면(거래처·프로젝트) — 텍스트 검색만 지원.
        // 그리드 컨테이너에 data-filter-cards 속성이 있으면 자식 카드를 거른다.
        const cardWrap = document.querySelector('[data-filter-cards]');
        if (!cardWrap) return;
        [...cardWrap.children].forEach((card) => {
          const hit = !qNorm
            || (card.textContent || '').toLowerCase().includes(qNorm);
          card.style.display = hit ? '' : 'none';
        });
        return;
      }
      // 기존 chip-dropdown 다중선택 + 새 chip-stack(자유 입력) 둘 다 합쳐 본다.
      const vendorPicked = new Set([
        ...selectedValuesForChip(row.querySelector('[data-filter="vendor"]') || document.createElement('div')),
        ...chipStackValues('vendor'),
      ]);
      const projectPicked = new Set([
        ...selectedValuesForChip(row.querySelector('[data-filter="project"]') || document.createElement('div')),
        ...chipStackValues('project'),
      ]);
      const managerPicked = new Set(chipStackValues('manager'));
      const itemPicked = new Set(chipStackValues('item'));
      const dateBox = row.querySelector('[data-filter="date"]');
      const dFrom = dateBox?.querySelector('.date-from')?.value || '';
      const dTo   = dateBox?.querySelector('.date-to')?.value || '';

      tbody.querySelectorAll('tr').forEach((tr) => {
        let show = true;
        if (qNorm && !tr.textContent.toLowerCase().includes(qNorm)) show = false;
        // 거래처: 행의 data-vendor는 콤마로 묶인 여러 거래처일 수 있다.
        if (show && vendorPicked.size > 0) {
          const rowVendors = (tr.dataset.vendor || '').split(',').map((s) => s.trim()).filter(Boolean);
          if (!rowVendors.some((v) => vendorPicked.has(v))) show = false;
        }
        if (show && projectPicked.size > 0) {
          if (!projectPicked.has((tr.dataset.project || '').trim())) show = false;
        }
        if (show && managerPicked.size > 0) {
          if (!managerPicked.has((tr.dataset.manager || '').trim())) show = false;
        }
        // 품목명: 한 문서의 품목들이 콤마로 묶여 있음. 품목명 안에도 콤마가 있어
        // ('장방형경광등 (슬림, A/C)') 쪼개지 않고 묶음 글자 안에 들어 있는지로 본다.
        if (show && itemPicked.size > 0) {
          const rowItems = (tr.dataset.item || '').toLowerCase();
          if (![...itemPicked].some((it) => rowItems.includes(it.toLowerCase()))) show = false;
        }
        if (show && (dFrom || dTo)) {
          const d = tr.dataset.date || '';
          if (dFrom && d && d < dFrom) show = false;
          if (dTo && d && d > dTo) show = false;
        }
        tr.style.display = show ? '' : 'none';
        // 숨겨지는 행이 체크돼 있었다면 해제 — 안 보이는 행이 일괄 작업에
        // 몰래 포함되는 사고 방지. change 를 쏴서 페이지의 선택 요약도 갱신.
        if (!show) {
          const c = tr.querySelector('.row-check');
          if (c && c.checked) {
            c.checked = false;
            c.dispatchEvent(new Event('change', { bubbles: true }));
          }
        }
      });
      // 정렬도 함께 처리 (applySort 는 정렬 셀렉터 없는 화면에선 바로 반환하므로
      // 번호 재부여는 여기서도 직접 호출)
      applySort();
      renumberVisibleRows();
    }
    // 보이는 행 순서대로 첫 열 숫자 박스를 1부터 다시 매긴다 — 필터·정렬 후에도
    // 첫 행이 1번이 되게. (박스 없는 표는 no-op)
    function renumberVisibleRows() {
      const tbody = document.querySelector('.list-table tbody');
      if (!tbody) return;
      let n = 0;
      tbody.querySelectorAll('tr').forEach((tr) => {
        if (tr.style.display === 'none') return;
        const box = tr.querySelector('.check-num .box');
        if (!box) return;
        n += 1;
        box.textContent = n;
      });
    }
    function applySort() {
      const row = document.querySelector('.filter-row');
      const tbody = document.querySelector('.list-table tbody');
      if (!row || !tbody) return;
      const sel = row.querySelector('.sort-select');
      if (!sel) return;
      const [field, dir] = sel.value.split('-');
      const factor = dir === 'asc' ? 1 : -1;
      const rows = [...tbody.querySelectorAll('tr')];
      rows.sort((a, b) => {
        if (field === 'amount') {
          return (parseFloat(a.dataset.amount || 0) - parseFloat(b.dataset.amount || 0)) * factor;
        }
        if (field === 'vendor') {
          return (a.dataset.vendor || '').localeCompare(b.dataset.vendor || '', 'ko') * factor;
        }
        // date
        return ((a.dataset.date || '') > (b.dataset.date || '') ? 1 : -1) * factor;
      });
      rows.forEach((tr) => tbody.appendChild(tr));
      renumberVisibleRows();
    }
    // 폰은 최근 100건만 받음 — 필터 칩을 넣으면 전체 목록을 받아 표를 바꿔 끼우고 다시 거름.
    // (안 그러면 오래된 발주서는 칩을 넣어도 0건)
    document.addEventListener('filter-chip-changed', async () => {
      const link = document.querySelector('a[data-full-list]');
      const tbody = document.querySelector('.list-table tbody');
      if (!link || !tbody || link.dataset.loading) return;
      link.dataset.loading = '1';
      link.textContent = '전체 불러오는 중…';
      try {
        const html = await (await fetch(link.href)).text();
        const fresh = new DOMParser().parseFromString(html, 'text/html').querySelector('.list-table tbody');
        if (!fresh) throw new Error('no tbody');
        tbody.innerHTML = fresh.innerHTML;
        link.closest('.card-sub').remove();
        applyFilters();
      } catch (_) {
        delete link.dataset.loading;
        link.textContent = '전체 불러오기 실패 — 눌러서 다시';
      }
    });
    // 검색 input · 정렬 셀렉트 · 날짜 칩 변경 시 필터 갱신
    document.addEventListener('input', (e) => {
      if (e.target.closest('.filter-row .search-box, .filter-row .chip-date')) {
        applyFilters();
        // 최근 몇백 건만 받은 목록이면 검색·날짜를 쓸 때 전체를 받아 와서 다시 거름 (2026-11-26, PC 도 300건 제한)
        if (document.querySelector('a[data-full-list]')) document.dispatchEvent(new Event('filter-chip-changed'));
      }
    });
    document.addEventListener('change', (e) => {
      if (e.target.matches('.sort-select')) applySort();
      // 폰 키보드엔 Enter 가 없을 수 있음 — 친 뒤 다른 곳을 누르면(칸을 벗어나면) 칩으로.
      // 목록에서 고른 경우(acPick 이 쏜 가짜 change)는 이미 칩이 됐으므로 건너뜀.
      if (e.isTrusted && e.target.matches('[data-filter-input]')
          && matchMedia('(pointer: coarse)').matches) handleFilterInputEnter(e.target);
      // 칩 메뉴 체크박스 변경 → 칩 라벨에 선택 개수 + 필터 적용
      if (e.target.closest('.chip-menu-item')) {
        const dropdown = e.target.closest('.chip-dropdown');
        const count = selectedValuesForChip(dropdown).length;
        const badge = dropdown.querySelector('.chip-badge');
        badge.textContent = count;
        badge.hidden = count === 0;
        dropdown.querySelector('.chip-toggle').classList.toggle('is-on', count > 0);
        dropdown.querySelector('.chip-selected-count').textContent = count;
        applyFilters();
      }
    });

    // ─ 칩 드롭다운 토글 ─
    document.addEventListener('click', (e) => {
      const toggle = e.target.closest('.chip-toggle');
      if (toggle) {
        e.preventDefault();
        const dropdown = toggle.closest('.chip-dropdown');
        // 다른 dropdown 닫고 이걸 토글
        document.querySelectorAll('.chip-dropdown.is-open').forEach((d) => {
          if (d !== dropdown) d.classList.remove('is-open');
        });
        dropdown.classList.toggle('is-open');
        if (dropdown.classList.contains('is-open')) {
          const s = dropdown.querySelector('.chip-search-input');
          if (s) setTimeout(() => s.focus(), 0);
        }
        return;
      }
      // "모두 해제"
      const clear = e.target.closest('.chip-clear');
      if (clear) {
        const dropdown = clear.closest('.chip-dropdown');
        dropdown.querySelectorAll('.chip-menu-item input[type="checkbox"]')
          .forEach((c) => { c.checked = false; });
        const badge = dropdown.querySelector('.chip-badge');
        badge.textContent = '0';
        badge.hidden = true;
        dropdown.querySelector('.chip-toggle').classList.remove('is-on');
        dropdown.querySelector('.chip-selected-count').textContent = '0';
        applyFilters();
        return;
      }
      // 바깥 클릭 시 모든 dropdown 닫기
      if (!e.target.closest('.chip-dropdown')) {
        document.querySelectorAll('.chip-dropdown.is-open').forEach((d) => d.classList.remove('is-open'));
      }
    });

    // 칩 메뉴 내부 검색 — 옵션을 필터
    document.addEventListener('input', (e) => {
      if (!e.target.classList.contains('chip-search-input')) return;
      const q = e.target.value.trim().toLowerCase();
      const menu = e.target.closest('.chip-menu');
      menu.querySelectorAll('.chip-menu-item').forEach((it) => {
        it.style.display = (!q || it.textContent.toLowerCase().includes(q)) ? '' : 'none';
      });
    });

    // ─ 필터 초기화 ─
    // 걸어 둔 조건(칩·기간·검색어·구식 드롭다운 체크)을 한 번에 비운다.
    // 정렬은 '조건' 이 아니라 보기 방식이라 그대로 둔다.
    (function setupFilterReset() {
      const row = document.querySelector('.filter-row');
      if (!row) return;

      function hasAnyFilter() {
        if (row.querySelector('.chip-stack [data-value]')) return true;
        if (row.querySelector('.chip-menu-item input[type="checkbox"]:checked')) return true;
        return [...row.querySelectorAll('.search-box input, .chip-date input')]
          .some((el) => el.value);
      }
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn ghost filter-reset';
      btn.textContent = '초기화';
      btn.title = '거래처·프로젝트·담당자·품목·기간·검색어를 모두 지웁니다 (정렬은 유지)';
      btn.addEventListener('click', () => {
        row.querySelectorAll('.chip-stack [data-value]').forEach((t) => t.remove());
        row.querySelectorAll('.chip-menu-item input[type="checkbox"]:checked')
           .forEach((c) => { c.checked = false; });
        row.querySelectorAll('.filter-input-cell > input, .chip-date input, .search-box input')
           .forEach((i) => { i.value = ''; });
        applyFilters();
        syncResetState();
        document.dispatchEvent(new CustomEvent('filter-chip-changed',
          { detail: { target: null, value: null, op: 'reset' } }));
      });
      row.appendChild(btn);

      function syncResetState() { btn.disabled = !hasAnyFilter(); }
      syncResetState();
      // 칩 추가·삭제와 직접 입력 모두에 반응.
      document.addEventListener('filter-chip-changed', syncResetState);
      row.addEventListener('input', syncResetState);
      row.addEventListener('change', syncResetState);
    })();
