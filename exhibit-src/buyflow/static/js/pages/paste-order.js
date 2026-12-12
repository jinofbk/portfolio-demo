// 쇼핑몰 주문 상세를 통째로 복사해 붙여 넣으면 품목 줄로 나눠 준다.
//
// 예전엔 여러 개를 한 번에 사면 "비타500 외 5건" 한 줄로 적었다. 그러면 무엇을
// 몇 개 샀는지 장부에 남지 않아 소모품 재고를 셀 수가 없다.
// 지금은 네이버페이 주문 상세(PC 화면, Ctrl+A → Ctrl+C)만 읽는다.
// 쿠팡 등은 예시 텍스트가 생기면 parseXxx 를 하나 더 두면 된다.
//
// 브라우저에선 window.parseOrderPaste, node 에선 module.exports 로 쓴다
// (tests/js/test_paste_order.js).
(function (root) {
  const num = (s) => parseInt(String(s).replace(/[^\d-]/g, ''), 10) || 0;

  // 결과: { shop, date, orderNo, total, items: [{seller, name, qty, price, itemNo}] }
  //   price 는 그 줄의 결제 금액(VAT 포함, 쿠폰 반영 후). total 은 카드 결제액.
  // 복사하는 방법에 따라 링크·글머리표가 섞여 온다:
  //   "* [판매자명티에스shop](https://…)" · "[상품명비락식혜…](https://…)" · "* 수량"
  // 이런 장식을 벗겨 평문 복사와 같은 줄로 만든다.
  const plain = (l) => l.trim()
    .replace(/^\*\s+/, '')
    .replace(/^\[(?=판매자명|상품명)/, '')
    .replace(/\]\(https?:[^)]*\)\s*$/, '');

  function parseNaver(text) {
    const lines = text.split(/\r?\n/).map(plain).filter(Boolean);
    const d = text.match(/(\d{4})\.(\d{2})\.(\d{2})\.\s*\d{1,2}:\d{2}/);
    const no = text.match(/^주문번호\s*(\d+)/m);
    const out = {
      shop: '네이버쇼핑',
      date: d ? `${d[1]}-${d[2]}-${d[3]}` : '',
      orderNo: no ? no[1] : '',
      total: 0,
      items: [],
    };
    let seller = '';
    let cur = null;
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      if (l.startsWith('판매자명')) seller = l.slice(4).trim();
      else if (l.startsWith('상품명')) {
        cur = { seller, name: l.slice(3).trim(), qty: 1, price: 0, itemNo: '' };
        out.items.push(cur);
      } else if (cur && l === '수량' && /^\d+개$/.test(lines[i + 1] || '')) {
        cur.qty = num(lines[i + 1]);
      } else if (cur && l === '옵션' && /\d+개$/.test(lines[i + 1] || '')) {
        // 옵션 상품은 수량이 옵션 글 끝에 붙어 온다: "구성선택: 식혜 175ml 30캔2개"
        cur.qty = num(lines[i + 1].match(/(\d+)개$/)[1]);
        cur.option = lines[i + 1].replace(/\d+개$/, '').trim();
      } else if (cur && l.startsWith('상품가격')) {
        // "상품가격26,340원27,100네이버…" — 앞의 값이 실제 낸 돈, 뒤는 지운 정가
        cur.price = num(l.match(/상품가격\s*([\d,]+)원/)[1]);
      } else if (cur && l.startsWith('상품주문번호')) {
        cur.itemNo = (l.match(/(\d{6,})/) || [])[1] || '';
      } else if (l === '주문금액') {
        const t = (lines[i + 1] || '').match(/총\s*([\d,]+)원/);
        if (t) out.total = num(t[1]);
      }
    }
    return out;
  }

  // 쿠팡 거래명세표 (주문 상세 → '거래명세서' 버튼으로 열린 창). 품목마다
  // 연/월/일 → 상품명 → 수량 → 거래액(VAT 포함) 순. 창에서 복사하면 한 줄 안의
  // 칸이 탭으로, PDF 에서 뽑으면 줄바꿈으로 나뉜다 — 둘 다 칸 구분으로 본다.
  function parseCoupang(text) {
    const lines = text.split(/[\r\n\t]+/).map((l) => l.trim()).filter(Boolean);
    const out = { shop: '쿠팡', date: '', orderNo: '', total: 0, items: [] };
    const end = lines.indexOf('총 거래액 합계');
    for (let i = lines.indexOf('비고') + 1; i > 0 && i + 5 < (end < 0 ? lines.length : end + 1); i++) {
      if (!(/^\d{4}$/.test(lines[i]) && /^\d{1,2}$/.test(lines[i + 1]) && /^\d{1,2}$/.test(lines[i + 2]))) continue;
      const day = `${lines[i]}-${lines[i + 1].padStart(2, '0')}-${lines[i + 2].padStart(2, '0')}`;
      out.date = out.date || day;
      out.items.push({ seller: '', name: lines[i + 3], qty: num(lines[i + 4]) || 1,
                       price: num(lines[i + 5]), itemNo: '' });
      i += 5;
    }
    const t = lines.indexOf('실제 총 결제 금액');
    if (t >= 0) out.total = num(lines[t + 1]);
    return out;
  }

  // 결과가 없으면 null, 읽을 수는 있는데 품목이 없는 화면이면 { error }.
  function parseOrderPaste(text) {
    if (/네이버페이/.test(text) && /상품주문번호/.test(text)) return parseNaver(text);
    if (/거\s*래\s*명\s*세\s*표/.test(text) && /쿠팡/.test(text)) return parseCoupang(text);
    if (/coupang|쿠팡/i.test(text) && /주문상세/.test(text)) {
      return { error: '쿠팡 주문상세 화면에는 상품명이 안 담김 — 그 화면의 "거래명세서" 버튼을 눌러 열린 창에서 Ctrl+A → Ctrl+C' };
    }
    return null;
  }

  root.parseOrderPaste = parseOrderPaste;
  if (typeof module !== 'undefined') module.exports = { parseOrderPaste };
})(typeof window !== 'undefined' ? window : globalThis);
