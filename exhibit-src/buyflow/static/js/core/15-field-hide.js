// 15-field-hide.js — 발주/구매 폼 헤더 필드 개인 숨김 설정
// app.js 분할본 (원본 1263-1359행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // =========================================================
    // 입력 폼 필드 숨김 — 발주/구매 폼의 안 쓰는 헤더 필드를 개인 설정으로 숨김.
    // form[data-draft-key] 를 scope 로 사용 (orders-new / purchases-new — 수정폼도 동일 구조).
    // 필수(required) 필드는 숨김 목록에서 제외.
    // =========================================================
    (function setupFormFieldToggle() {
      const grid = document.querySelector('form .grid-compact');
      if (!grid) return;
      const form = grid.closest('form');
      // scope: 폼 URL 기반 (신규/수정 같은 폼 구조 공유)
      const scope = location.pathname.startsWith('/purchases') ? 'purchase-form'
                  : (location.pathname.startsWith('/orders') || location.pathname === '/')
                    ? 'order-form' : null;
      if (!scope || !form) return;
      const labels = [...grid.querySelectorAll(':scope > label')];
      if (!labels.length) return;
      const nameOf = (lb) => (lb.childNodes[0]?.textContent || '').trim() || '필드';
      const isRequired = (lb) => !!lb.querySelector('[required]');
      let hidden = {};
      function apply() {
        labels.forEach((lb, i) => {
          lb.style.display = hidden[i] ? 'none' : '';
        });
      }
      fetch('/api/user-settings/form-fields/' + scope)
        .then((r) => r.json())
        .then((j) => {
          if (j && j.value && j.value.hidden) {
            hidden = j.value.hidden;
            apply();
          }
        })
        .catch(() => {});
      function save() {
        fetch('/api/user-settings/form-fields/' + scope, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ value: { hidden } }),
        }).catch(() => {});
      }
      // 설정 버튼 — 섹션 헤더에 주입
      const head = grid.closest('.card')?.querySelector('.section-head');
      if (!head) return;
      const gear = document.createElement('button');
      gear.type = 'button';
      gear.className = 'btn ghost form-field-gear';
      gear.title = '이 폼에서 안 쓰는 필드 숨기기 (개인 설정)';
      gear.innerHTML = '<span class="i i-settings"></span> 필드';
      gear.style.cssText = 'margin-left:auto; padding:2px 10px; font-size:11px';
      head.appendChild(gear);
      gear.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelectorAll('.col-vis-menu').forEach((m) => m.remove());
        const menu = document.createElement('div');
        menu.className = 'col-vis-menu';
        const r = gear.getBoundingClientRect();
        menu.style.left = (r.left + window.scrollX - 120) + 'px';
        menu.style.top = (r.bottom + window.scrollY + 4) + 'px';
        menu.innerHTML = '<div class="col-vis-title">폼 필드 표시</div>';
        labels.forEach((lb, i) => {
          const req = isRequired(lb);
          const row = document.createElement('label');
          row.className = 'col-vis-row';
          row.innerHTML = `<input type="checkbox" ${hidden[i] ? '' : 'checked'} ${req ? 'disabled' : ''}>
            <span>${nameOf(lb)}${req ? ' <span style="color:var(--muted)">(필수)</span>' : ''}</span>`;
          row.querySelector('input').addEventListener('change', (ev) => {
            if (ev.target.checked) delete hidden[i];
            else hidden[i] = true;
            apply();
            save();
          });
          menu.appendChild(row);
        });
        const reset = document.createElement('button');
        reset.type = 'button';
        reset.className = 'col-vis-reset';
        reset.textContent = '전체 표시';
        reset.addEventListener('click', () => {
          hidden = {};
          apply();
          save();
          menu.querySelectorAll('input').forEach((c) => { c.checked = true; });
        });
        menu.appendChild(reset);
        document.body.appendChild(menu);
        setTimeout(() => {
          const closer = (ev) => {
            if (!menu.contains(ev.target)) {
              menu.remove();
              document.removeEventListener('click', closer);
            }
          };
          document.addEventListener('click', closer);
        }, 0);
      });
    })();
