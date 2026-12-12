// 구매서 폼 — 지불 기록 카드 (수정 모드 전용).
// 분할 지급 목록/추가/삭제 + 잔액 요약. 사용자 값은 textContent 로만 삽입.
// purchase_form.html 인라인에서 분리 (순수 이동).
  // ─ 지불 기록 (수정 모드 전용) ─ 목록/추가/삭제 + 잔액 요약.
  // 모든 사용자 값은 textContent 로만 삽입 (XSS 방지 규약).
  (function setupPayments() {
    const card = document.getElementById('payments-card');
    if (!card) return;
    const pid = card.dataset.purchaseId;
    const listEl = document.getElementById('pay-list');
    const summaryEl = document.getElementById('pay-summary');
    const dateEl = document.getElementById('pay-date');
    const amountEl = document.getElementById('pay-amount');
    const methodEl = document.getElementById('pay-method');
    const noteEl = document.getElementById('pay-note');
    if (!listEl || !summaryEl) return;
    if (dateEl && !dateEl.value) {
      dateEl.value = new Date().toISOString().slice(0, 10);
    }
    const won = (n) => Math.round(Number(n) || 0).toLocaleString();

    function renderSummary(d) {
      summaryEl.textContent = '';
      const mk = (label, value, strong) => {
        const box = document.createElement('span');
        box.className = 'pay-sum-item' + (strong ? ' pay-sum-strong' : '');
        const l = document.createElement('span');
        l.textContent = label + ' ';
        const v = document.createElement('b');
        v.className = 'mono';
        v.textContent = value;
        box.append(l, v);
        return box;
      };
      summaryEl.append(
        mk('총액', won(d.total) + '원'),
        mk('지불 누계', won(d.paid) + '원'),
        mk('잔액', won(d.balance) + '원', d.balance > 0.5),
      );
      if (d.balance <= 0.5 && d.total > 0) {
        const done = document.createElement('span');
        done.className = 'pill pill-success';
        done.textContent = '완납';
        summaryEl.appendChild(done);
      }
    }

    function renderList(d) {
      listEl.textContent = '';
      if (!d.items.length) {
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 6;
        td.className = 'empty';
        td.textContent = d.status === '정산'
          ? '지불 기록 없음 — 상태가 이미 정산이라 완납으로 간주 중.'
          : '아직 지불 기록이 없습니다.';
        tr.appendChild(td);
        listEl.appendChild(tr);
        return;
      }
      d.items.forEach((p) => {
        const tr = document.createElement('tr');
        const cells = [
          [p.pay_date || '', 'mono'],
          [won(p.amount), 'num mono'],
          [p.method || '', ''],
          [p.note || '', ''],
          [p.username || '', 'cell-sub'],
        ];
        cells.forEach(([text, cls]) => {
          const td = document.createElement('td');
          if (cls) td.className = cls;
          td.textContent = text;
          tr.appendChild(td);
        });
        const tdDel = document.createElement('td');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-icon btn-icon-del';
        btn.title = '지불 기록 삭제';
        btn.textContent = '✕';
        btn.addEventListener('click', async () => {
          if (!(await appConfirm('이 지불 기록을 삭제할까요? 상태도 다시 계산됩니다.', { danger: true, okLabel: '삭제' }))) return;
          const r = await fetch('/api/payments/' + p.id, { method: 'DELETE' })
            .catch(() => null);
          if (!r || !r.ok) { notify('삭제 실패'); return; }
          load();
        });
        tdDel.appendChild(btn);
        tr.appendChild(tdDel);
        listEl.appendChild(tr);
      });
    }

    async function load() {
      try {
        const r = await fetch('/api/payments/purchase/' + pid);
        const d = await r.json();
        renderSummary(d);
        renderList(d);
      } catch (_) {
        listEl.textContent = '';
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 6;
        td.className = 'empty';
        td.textContent = '지불 기록을 불러오지 못했습니다.';
        tr.appendChild(td);
        listEl.appendChild(tr);
      }
    }

    document.getElementById('pay-add')?.addEventListener('click', async () => {
      const amount = (amountEl.value || '').replace(/,/g, '').trim();
      if (!amount) { amountEl.focus(); return; }
      const body = new URLSearchParams({
        amount,
        pay_date: dateEl.value || '',
        method: methodEl.value || '',
        note: noteEl.value || '',
      });
      const r = await fetch('/api/payments/purchase/' + pid, {
        method: 'POST', body,
      }).catch(() => null);
      if (!r || !r.ok) {
        let msg = '지불 기록 추가 실패';
        try { msg = (await r.json()).error || msg; } catch (_) {}
        notify(msg);
        return;
      }
      amountEl.value = '';
      noteEl.value = '';
      if (window.toast) window.toast({ msg: '지불 기록 추가됨', kind: 'success' });
      load();
    });
    // 금액 입력에 콤마 자동 표시
    amountEl?.addEventListener('input', () => {
      const raw = amountEl.value.replace(/[^\d.-]/g, '');
      if (raw === '' || raw === '-') return;
      const n = Number(raw);
      if (!Number.isNaN(n)) amountEl.value = n.toLocaleString();
    });
    load();
  })();
