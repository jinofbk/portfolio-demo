// 구매서 폼 — 공용 엔진(_doc-form.js) + 구매 전용 부분만.
// 구매 전용: 거래처 결제조건 → pay_due 자동 계산, [발주내역에서 불러오기].
// 서버 값과 모드 플래그는 #purchase-form-boot JSON 으로 받는다.
const BOOT = JSON.parse(document.getElementById('purchase-form-boot').textContent);
// 거래처 이름 → {days, label} — 거래처 선택 시 pay_due 자동 계산용.
const vendorPaymentTerms = BOOT.vendorPaymentTerms;
// 엔진이 만들어지기 전에도 참조되므로 여기서 직접 잡는다(엔진 반환값에 의존 금지).
const linesBody = document.getElementById('lines-body');

// 첫 번째 라인의 거래처를 보고 결제조건에 따라 pay_due 를 자동 채운다.
// 사용자가 직접 pay_due 를 바꾼 적이 있으면 덮어쓰지 않음(data-touched).
function autoFillPayDue() {
  const payDue = document.getElementById('pay_due');
  const hint = document.getElementById('pay-due-hint');
  if (!payDue) return;
  const buyDate = document.querySelector('input[name="buy_date"]')?.value || '';
  const firstVendor = linesBody.querySelector('input[name="line_vendor"]')?.value?.trim();
  if (!firstVendor || !buyDate) { if (hint) hint.textContent = ''; return; }
  const terms = vendorPaymentTerms[firstVendor];
  if (!terms) { if (hint) hint.textContent = ''; return; }
  let label = terms.label ? `결제 조건: ${terms.label}` : '';
  if (terms.days !== null && terms.days !== undefined) {
    // buyDate + days 일
    const d = new Date(buyDate);
    if (!isNaN(d)) {
      d.setDate(d.getDate() + Number(terms.days));
      const pad = (n) => String(n).padStart(2, '0');
      const calc = `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
      if (!payDue.dataset.touched) {
        payDue.value = calc;
      }
      label += (label ? ' · ' : '결제 조건: ') + `${terms.days}일 → ${calc}`;
    }
  }
  if (hint) hint.textContent = label;
}
document.getElementById('pay_due')?.addEventListener('change', (e) => {
  e.target.dataset.touched = '1';
});
document.querySelector('input[name="buy_date"]')?.addEventListener('change', autoFillPayDue);

// 라인 거래처가 바뀌면 결제조건을 다시 본다 (onVendorChange 훅).
window.initDocForm(BOOT, { onVendorChange: autoFillPayDue });

// 페이지 진입 직후 한 번 — 발주서에서 가져온 line_vendor 가 미리 있을 때 작동.
setTimeout(autoFillPayDue, 50);

// 발주에서 불러오기 — picker 를 stacked modal 로 띄운다. picker 안에서
// 발주 선택 시 부모 iframe 의 src 를 from_order 모드로 바꿔 폼이 prefill 된다.
const openPickBtn = document.getElementById('open-pick-order');
if (openPickBtn) {
  openPickBtn.addEventListener('click', () => {
    const url = '/purchases/pick-order?embed=1&only_open=1';
    // 모달 안 — 부모의 openStackedModal 헬퍼로 stacked dialog 띄움.
    if (window.top !== window && window.top.openStackedModal) {
      window.top.openStackedModal(url, '발주내역에서 불러오기');
    } else if (typeof window.openStackedModal === 'function') {
      window.openStackedModal(url, '발주내역에서 불러오기');
    } else {
      // 풀페이지에서도 stacked 못 띄우면 직접 이동(폴백).
      window.location.href = url;
    }
  });
}
