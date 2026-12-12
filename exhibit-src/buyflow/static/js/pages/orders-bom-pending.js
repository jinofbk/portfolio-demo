// 발주 목록 — BOM 편집기가 localStorage 에 남긴 임시 발주 데이터 카드.
// 거래처 1건 클릭하면 신규 발주 모달을 prefill 한다.
// orders_list.html 인라인에서 분리 (순수 이동).
  // BOM 임시 발주 데이터 — 있으면 카드 표시. 거래처 1건씩 클릭 → 신규 발주 모달 prefill.
  (function showBomPending() {
    let data;
    try { data = JSON.parse(localStorage.getItem('bom:pending-orders') || 'null'); } catch (_) {}
    if (!data || !data.orders?.length) return;
    const card = document.getElementById('bom-pending-card');
    card.hidden = false;
    document.getElementById('bom-pending-count').textContent = data.orders.length;
    const body = document.getElementById('bom-pending-body');
    // vendor 는 사용자 입력(BOM 편집기) — textContent 로만 넣어 XSS 차단.
    body.textContent = '';
    data.orders.forEach((o, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bom-pending-row';
      btn.dataset.idx = i;
      const vendor = document.createElement('span');
      vendor.className = 'bom-pending-vendor';
      vendor.textContent = o.vendor;
      const meta = document.createElement('span');
      meta.className = 'bom-pending-meta';
      meta.textContent = `${o.lines.length}품목 · ${o.lines.reduce((s,l)=>s+(Number(l.qty)||0),0)}수량`;
      btn.append(vendor, meta);
      body.appendChild(btn);
    });
    body.addEventListener('click', (e) => {
      const btn = e.target.closest('.bom-pending-row');
      if (!btn) return;
      const order = data.orders[+btn.dataset.idx];
      if (!order) return;
      // localStorage 에 prefill 데이터를 두고, 신규 발주 모달이 그걸 읽어서 채우게 함
      sessionStorage.setItem('bom:prefill', JSON.stringify(order));
      // 신규 발주서 모달 열기 (편집 모달 인프라 활용)
      if (typeof window.openEditModal === 'function') {
        window.openEditModal('/orders/new?embed=1&from=bom');
      } else {
        window.location.href = '/orders/new?from=bom';
      }
    });
    document.getElementById('bom-pending-clear').addEventListener('click', async () => {
      if (!(await appConfirm('이 BOM 데이터를 버릴까요?', { danger: true, okLabel: '버리기' }))) return;
      localStorage.removeItem('bom:pending-orders');
      card.hidden = true;
    });
  })();
