// 07-inline-edit.js — 목록 셀 더블클릭 인라인 편집
// app.js 분할본 (원본 444-505행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // --- 인라인 편집 (목록 셀 더블클릭) ---
    // 셀에 class="inline-editable" data-field="X" data-order-id="N" 박혀있으면
    // 더블클릭 시 input 으로 변환, Enter/blur 시 서버에 저장.
    document.addEventListener('dblclick', async (e) => {
      const td = e.target.closest('.inline-editable');
      if (!td || td.dataset.editing) return;
      td.dataset.editing = '1';
      const field = td.dataset.field;
      const orderId = td.dataset.orderId;
      const orig = (td.querySelector('span')?.textContent || '').trim();
      const startVal = orig === '—' ? '' : orig;
      const input = document.createElement('input');
      input.type = field === 'due_date' ? 'date' : 'text';
      input.value = startVal;
      input.className = 'inline-edit-input';
      td.textContent = '';
      td.appendChild(input);
      input.focus();
      input.select();
      // 셀 복원은 항상 textContent 로 — 사용자 입력이 HTML 로 해석되면 XSS.
      const setCell = (text) => {
        const span = document.createElement('span');
        span.className = 'mono';
        span.textContent = text;
        td.textContent = '';
        td.appendChild(span);
      };
      let finishing = false; // Enter 와 blur 가 겹쳐 이중 저장되는 것 방지
      const finish = async (commit) => {
        if (finishing) return;
        finishing = true;
        if (!commit) {
          setCell(orig);
          delete td.dataset.editing;
          return;
        }
        const newVal = input.value.trim();
        if (newVal === startVal) {
          setCell(orig);
          delete td.dataset.editing;
          return;
        }
        try {
          const body = new URLSearchParams({ field, value: newVal });
          const r = await fetch(`/api/orders/${orderId}/field`, { method: 'POST', body });
          if (!r.ok) throw new Error('save failed');
          setCell(newVal || '—');
          if (window.toast) window.toast({ msg: '저장됨', kind: 'success' });
        } catch (_) {
          setCell(orig);
          if (window.toast) window.toast({ msg: '저장 실패', kind: 'error' });
        } finally {
          delete td.dataset.editing;
        }
      };
      input.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') { ev.preventDefault(); finish(true); }
        else if (ev.key === 'Escape') { ev.preventDefault(); finish(false); }
      });
      input.addEventListener('blur', () => finish(true));
    });
