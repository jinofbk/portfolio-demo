// 발주서 폼 — 공용 엔진(_doc-form.js) + 발주 전용 부분만.
// 발주 전용: BOM 편집기에서 넘어온 prefill 데이터로 라인 채우기.
// 서버 값과 모드 플래그는 #order-form-boot JSON 으로 받는다.
const BOOT = JSON.parse(document.getElementById('order-form-boot').textContent);
const F = window.initDocForm(BOOT);

// BOM 에서 받은 prefill 데이터가 있으면 라인 채움. URL ?from=bom 일 때만.
if (BOOT.isNew) (function applyBomPrefill() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('from') !== 'bom') return;
  let raw;
  try {
    raw = (window.top || window.parent || window).sessionStorage.getItem('bom:prefill');
  } catch (_) { raw = sessionStorage.getItem('bom:prefill'); }
  if (!raw) return;
  let data;
  try { data = JSON.parse(raw); } catch (_) { return; }
  if (!data || !data.lines) return;
  // 기존 빈 라인 제거 + lines 데이터로 새 행 추가
  F.body.querySelectorAll('tr').forEach((tr) => tr.remove());
  data.lines.forEach((ln) => {
    F.addLine();
    const last = F.body.querySelector('tr:last-child');
    if (!last) return;
    last.querySelector('input[name="line_vendor"]').value = data.vendor || '';
    last.querySelector('input[name="line_item"]').value = ln.item_name || '';
    last.querySelector('input[name="line_spec"]').value = ln.spec || '';
    last.querySelector('.qty').value = ln.qty || 0;
    last.querySelector('.price').value = ln.unit_price || 0;
    last.querySelector('input[name="line_note"]').value = ln.note || '';
    F.recalc(last);
  });
  F.renumberRows();
  F.recalcVatSummary();
  // prefill 데이터는 1회 소진 — 다음 모달에선 안 적용
  try {
    (window.top || window.parent || window).sessionStorage.removeItem('bom:prefill');
  } catch (_) { sessionStorage.removeItem('bom:prefill'); }
  if (window.top?.toast) window.top.toast({ msg: 'BOM 데이터로 채워짐 — 거래처·일자 확인 후 저장', kind: 'info' });
})();

// 쇼핑몰 주문 붙여넣기 → 품목 줄. 파싱은 paste-order.js.
// 금액은 이 앱의 관례대로 VAT 별도(공급가)로 넣는다: 줄 공급가 = round(결제액/1.1).
// 줄 합계가 카드 결제액과 다르면(배송비가 따로 붙었거나 쿠폰이 줄에 안 묻은 경우)
// 차액을 '배송비' / '할인' 줄로 하나 더 넣어 합계를 맞춘다.
(function setupPasteOrder() {
  const btn = document.getElementById('paste-order-apply');
  if (!btn) return;
  const msg = document.getElementById('paste-order-msg');
  // 사내 소모품(커피·음료·용지 …)은 지금까지 전부 이 프로젝트로 들어갔다.
  const DEFAULT_PRJ = (BOOT.projects || []).find((p) => p.code === 'PJ000002');

  btn.addEventListener('click', () => {
    const o = window.parseOrderPaste(document.getElementById('paste-order-text').value);
    if (!o || o.error || !o.items.length) {
      msg.textContent = (o && o.error) ||
        '주문 상세로 읽히지 않음 — 네이버페이 주문 상세 / 쿠팡 거래명세서 화면 전체를 복사했는지 확인';
      return;
    }
    const rows = o.items.map((it) => ({
      vendor: o.shop, item: it.name, qty: it.qty, pay: it.price,
      note: [it.seller && `판매자 ${it.seller}`, it.itemNo && `상품주문 ${it.itemNo}`]
        .filter(Boolean).join(' · '),
    }));
    const diff = o.total - rows.reduce((s, r) => s + r.pay, 0);
    if (o.total && diff) {
      rows.push({ vendor: o.shop, item: diff > 0 ? '배송비' : '할인', qty: 1, pay: diff,
                  note: '줄 합계와 결제액의 차이' });
    }

    const v = (name) => document.querySelector(`[name="${name}"]`);
    if (BOOT.isNew) {
      if (o.date) { v('order_date').value = o.date; v('due_date').value = o.date; }
      if (DEFAULT_PRJ && !v('project_code').value && !v('project_name').value) {
        v('project_code').value = DEFAULT_PRJ.code;
        v('project_name').value = DEFAULT_PRJ.name;
      }
    }
    if (o.orderNo && !v('note').value) v('note').value = `${o.shop} 주문 ${o.orderNo}`;
    const mode = document.getElementById('vat_mode');
    mode.value = 'exclusive';

    // 붙여넣기는 그 주문의 전부다 — 기존 줄("X 외 n건" 같은)은 지우고 새로 채운다.
    F.body.querySelectorAll('tr').forEach((tr) => tr.remove());
    rows.forEach((r) => {
      F.addLine();
      const tr = F.body.querySelector('tr:last-child');
      tr.querySelector('input[name="line_vendor"]').value = r.vendor;
      tr.querySelector('input[name="line_item"]').value = r.item;
      tr.querySelector('.qty').value = r.qty;
      tr.querySelector('.price').value = Math.round(r.pay / 1.1) / r.qty;
      tr.querySelector('input[name="line_note"]').value = r.note;
      F.recalc(tr);
    });
    F.renumberRows();
    mode.dispatchEvent(new Event('change'));
    msg.textContent = `${o.items.length}개 품목${diff ? ' + 차액 1줄' : ''} 채움 · 결제액 ${o.total.toLocaleString()}원 — 품목명은 짧게 고쳐도 됨`;
  });
})();

// 견적서·거래명세서 PDF → 품목 줄 초안. 읽기는 서버(/api/orders/read-doc, 규칙만 — doc_rules.py).
// 채운 줄은 초안이다: 품목명은 서류 글자 그대로라 목록의 품목으로 골라 고치고, 금액은 서류와 대조한다.
(function setupReadDoc() {
  const btn = document.getElementById('read-doc-apply');
  if (!btn) return;
  const msg = document.getElementById('read-doc-msg');
  btn.addEventListener('click', async () => {
    const f = document.getElementById('read-doc-file').files[0];
    if (!f) { msg.textContent = '파일을 먼저 고르세요'; return; }
    btn.disabled = true;
    msg.textContent = '읽는 중… (스캔본·사진은 1분쯤 걸릴 수 있음)';
    try {
      const body = new FormData();
      body.append('file', f);
      const r = await fetch('/api/orders/read-doc', { method: 'POST', body });
      const o = await r.json();
      if (!r.ok || o.error || !o.lines.length) {
        msg.textContent = o.error || o.notes.join(' · ');
        return;
      }
      const vendor = o.vendors.length === 1 ? o.vendors[0] : '';
      document.getElementById('vat_mode').value = 'exclusive';
      F.body.querySelectorAll('tr').forEach((tr) => tr.remove());
      o.lines.forEach((ln) => {
        F.addLine();
        const tr = F.body.querySelector('tr:last-child');
        tr.querySelector('input[name="line_vendor"]').value = vendor;
        tr.querySelector('input[name="line_item"]').value = ln.name;
        if (ln.spec) tr.querySelector('input[name="line_spec"]').value = ln.spec;
        tr.querySelector('.qty').value = ln.qty ?? '';
        tr.querySelector('.price').value = ln.price ?? '';
        F.recalc(tr);
      });
      F.renumberRows();
      document.getElementById('vat_mode').dispatchEvent(new Event('change'));
      const note = document.querySelector('[name="note"]');
      if (note && !note.value) note.value = `${f.name.replace(/\.(pdf|jpe?g|png)$/i, '')}${o.date ? ` (${o.date})` : ''}`;
      const who = vendor ? `거래처 ${vendor}` : o.vendors.length ? `거래처 후보 ${o.vendors.join(', ')} — 골라 넣으세요` : '거래처는 직접 넣으세요';
      msg.textContent = `${o.lines.length}줄 채움 · ${o.notes.join(' · ')} · ${who} · 품목명은 목록에서 골라 고치세요`;
    } catch (e) {
      msg.textContent = '읽지 못했습니다 — 품목을 직접 넣으세요';
    } finally {
      btn.disabled = false;
    }
  });
})();
