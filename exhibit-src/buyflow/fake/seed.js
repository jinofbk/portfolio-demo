// 바이플로우 전시용 가짜 데이터. 가상 음향회사 "울림음향"의 구매 업무 — 회사·거래처·사업·사람 이름은 모두 지어낸 것.
// 날짜는 오늘 기준 며칠 전/후(d)로 적고 불러올 때 계산한다 → 언제 열어도 납기 지남·임박·입고 대기가 섞여 보인다.

export const USER = {
  id: 1, username: "demo", name: "김성진", role: "manager", manager_name: "김성진", password_must_change: false,
  perms: ["w_project", "w_plan", "w_order", "w_purchase", "w_stock", "w_finance", "w_master", "approve", "danger", "users", "audit"],
  role_label: "관리자 (전시용)", perms_custom: false, tasks_ok: false,
};

const VENDORS = [
  // 이름, 분류, 담당, 결제 조건(일), 결제 조건 글
  ["소리나무상사", "스피커", "한도윤", 30, "월말 마감 30일"],
  ["다온전자", "앰프", "서예린", 30, "월말 마감 30일"],
  ["한결부품", "커넥터·부자재", "문태오", 0, "선결제"],
  ["세종케이블", "케이블", "윤가람", 15, "15일"],
  ["바른음향유통", "마이크·믹서", "오세빈", 45, "월말 마감 45일"],
  ["미래랙시스템", "랙·케이스", "장하율", 30, "월말 마감 30일"],
];

const ITEMS = [
  // 품명, 모델, 규격, 단위, 단가, 분류, 공급처
  ["라인어레이 스피커", "ULA-208", "8인치 2웨이", "대", 2400000, "스피커", "소리나무상사"],
  ["서브우퍼", "USB-18", "18인치", "대", 1800000, "스피커", "소리나무상사"],
  ["리깅 프레임", "URF-8", "라인어레이용", "개", 640000, "스피커", "소리나무상사"],
  ["천장 스피커", "UCS-6", "6인치 30W", "개", 68000, "스피커", "소리나무상사"],
  ["파워앰프", "UPA-2K", "2CH 1000W", "대", 1350000, "앰프", "다온전자"],
  ["PA 방송 앰프", "UPB-240", "240W 5회로", "대", 890000, "앰프", "다온전자"],
  ["디지털 믹서", "UM-32", "32CH", "대", 4200000, "믹서", "바른음향유통"],
  ["무선 마이크 세트", "UW-2", "핸드 2채널", "세트", 760000, "마이크", "바른음향유통"],
  ["스피커 케이블", "2C 2.5SQ", "300m 롤", "롤", 285000, "케이블", "세종케이블"],
  ["마이크 케이블", "XLR 2P", "100m 롤", "롤", 190000, "케이블", "세종케이블"],
  ["스피콘 커넥터", "NL4", "4극", "개", 9800, "커넥터", "한결부품"],
  ["XLR 커넥터", "XLR-3", "수·암", "개", 4500, "커넥터", "한결부품"],
  ["랙 케이스", "UR-12", "12U 바퀴형", "대", 520000, "랙", "미래랙시스템"],
  ["전원 분배기", "PD-8", "8구 순차", "대", 230000, "랙", "미래랙시스템"],
];

const PROJECTS = [
  // 코드, 이름, 발주처, 시작 d, 끝 d, 예산, 상태
  ["PJ000001", "가람시 문화회관 음향 개보수", "가람시 문화회관(가상)", -60, 45, 98000000, "진행"],
  ["PJ000002", "새빛초 방송설비 교체", "새빛초등학교(가상)", -20, 30, 24000000, "진행"],
  ["PJ000003", "한울교회 라인어레이 설치", "한울교회(가상)", -5, 70, 62000000, "진행"],
  ["PJ000004", "소모품·예비 재고", "울림음향", -200, null, 0, "진행"],
];

// 발주서: [사업, 거래처, 발주 d, 납기 d, 상태, 줄[[품명, 수량, 단가?]], 입고 [줄번호, 수량, d]]
// 상태: a 결재대기 · p 결재완료 · r 발주준비(기안) · s 발주완료(메일 보냄)
const ORDERS = [
  ["PJ000004", "다온전자", -160, -150, "s", [["PA 방송 앰프", 2]], [[0, 2, -152]]],
  ["PJ000004", "한결부품", -130, -125, "s", [["스피콘 커넥터", 60], ["XLR 커넥터", 80]], [[0, 60, -126], [1, 80, -126]]],
  ["PJ000004", "세종케이블", -95, -90, "s", [["마이크 케이블", 3]], [[0, 3, -91]]],
  ["PJ000001", "한결부품", -50, -42, "s", [["스피콘 커넥터", 40]], [[0, 40, -43]]],
  ["PJ000001", "소리나무상사", -40, -10, "s", [["라인어레이 스피커", 8], ["리깅 프레임", 2]], [[0, 8, -12], [1, 2, -12]]],
  ["PJ000001", "다온전자", -35, -5, "s", [["파워앰프", 4]], [[0, 2, -7]]],
  ["PJ000001", "세종케이블", -30, -20, "s", [["스피커 케이블", 3], ["마이크 케이블", 2]], [[0, 3, -21], [1, 2, -21]]],
  ["PJ000001", "바른음향유통", -12, 3, "s", [["디지털 믹서", 1], ["무선 마이크 세트", 2]], []],
  ["PJ000002", "다온전자", -8, 10, "r", [["PA 방송 앰프", 2]], []],
  ["PJ000002", "소리나무상사", -6, 12, "p", [["천장 스피커", 40, 65000]], []],
  ["PJ000002", "한결부품", -2, 14, "a", [["스피콘 커넥터", 20], ["XLR 커넥터", 30]], []],
  ["PJ000004", "미래랙시스템", -1, 9, "a", [["랙 케이스", 2], ["전원 분배기", 2]], []],
];

// 발주계획 줄: [사업, 품명, 수량, 거래처, 상태, 견적가, 연결할 발주서 번호(ORDERS 순번)]
const PLAN = [
  ["PJ000001", "라인어레이 스피커", 8, "소리나무상사", "발주", 2400000, 4],
  ["PJ000001", "리깅 프레임", 2, "소리나무상사", "발주", 640000, 4],
  ["PJ000001", "파워앰프", 4, "다온전자", "발주", 1350000, 5],
  ["PJ000001", "스피커 케이블", 3, "세종케이블", "발주", 285000, 6],
  ["PJ000001", "디지털 믹서", 1, "바른음향유통", "발주", 4200000, 7],
  ["PJ000001", "무선 마이크 세트", 2, "바른음향유통", "발주", 760000, 7],
  ["PJ000001", "전원 분배기", 2, "", "확인 필요", null, null],
  ["PJ000002", "PA 방송 앰프", 2, "다온전자", "발주", 890000, 8],
  ["PJ000002", "천장 스피커", 40, "소리나무상사", "발주", 65000, 9],
  ["PJ000002", "스피콘 커넥터", 20, "한결부품", "발주", 9800, 10],
  // 한울교회: 아직 발주서가 없다. '확정' 줄을 한 번에 거래처별 발주서로 만드는 장면
  ["PJ000003", "라인어레이 스피커", 12, "소리나무상사", "확정", 2300000, null],
  ["PJ000003", "서브우퍼", 4, "소리나무상사", "확정", 1750000, null],
  ["PJ000003", "리깅 프레임", 2, "소리나무상사", "견적받음", 620000, null],
  ["PJ000003", "파워앰프", 6, "다온전자", "확정", 1320000, null],
  ["PJ000003", "디지털 믹서", 1, "바른음향유통", "견적요청", null, null],
  ["PJ000003", "스피커 케이블", 4, "세종케이블", "확정", 280000, null],
  ["PJ000003", "스피콘 커넥터", 30, "", "미발주", null, null],
  ["PJ000003", "랙 케이스", 1, "미래랙시스템", "재고 사용", null, null],
];

// 구매서: [발주서 순번(ORDERS), 상태] — 다 받은 발주는 구매서로, 오래된 것은 정산까지. 믹서는 받기 전에 먼저 산 것(입고대기)
const PURCHASES = [[0, "정산"], [1, "정산"], [2, "정산"], [3, "입고"], [4, "입고"], [6, "입고"], [7, "입고대기"]];

// 수주(고객 주문): [사업, 수주 d, 납기 d, 줄[[품명, 금액]]]
const SALES = [
  ["PJ000001", -65, 45, [["라인어레이 시스템 일식", 52000000], ["앰프·믹서 랙 일식", 31000000], ["설치·조정", 9500000]]],
  ["PJ000002", -25, 30, [["방송설비 일식", 22000000], ["설치", 3800000]]],
  ["PJ000003", -7, 70, [["라인어레이 시스템 일식", 58000000], ["설치·튜닝", 6500000]]],
];

export function seed(day) {
  const s = { vendors: [], items: [], projects: [], orders: [], lines: [], stock: [], stockLines: [], events: [], plan: [], planOrder: [],
    milestones: [], receipts: {}, comments: [], userSettings: {}, purchases: [], plines: [], payments: [], sales: [], salesLines: [],
    audit: [], trash: [], seq: {} };
  const id = (k) => (s.seq[k] = (s.seq[k] || 0) + 1);
  VENDORS.forEach(([name, category, contact_person, days, label]) => s.vendors.push({
    id: id("vendor"), name, business_no: "", phone: "010-0000-0000", fax: "", email: "", contact_person, category,
    address: "가상시 울림로 " + (s.vendors.length + 1) * 10, note: "", payment_terms_days: days, payment_terms_label: label, created_at: day(-300) }));
  ITEMS.forEach(([name, model, spec, unit, unit_price, category, supplier]) => {
    const i = id("item");
    s.items.push({ id: i, code: "MT" + String(i).padStart(6, "0"), name, model, spec, unit, unit_price, note: "", category, supplier, status: "사용", consumable: 0, created_at: day(-300), updated_at: day(-300) });
  });
  PROJECTS.forEach(([code, name, client_name, a, b, budget, status]) => s.projects.push({
    code, name, client_name, start_date: day(a), end_date: b == null ? null : day(b), budget, status, manager_name: "김성진",
    description: "", contract_amount: budget, used_count: 0, last_used: null, z_folder: "" }));
  s.seq.project = PROJECTS.length;

  const item = (n) => s.items.find(x => x.name === n);
  const docNos = {};
  ORDERS.forEach(([pc, vendor, d, due, st, lines, ins]) => {
    const p = s.projects.find(x => x.code === pc);
    const date = day(d);
    const n = (docNos[date] = (docNos[date] || 0) + 1);
    const h = { id: id("order"), doc_no: `BF-${date.replace(/-/g, "/")}-${String(n).padStart(2, "0")}`, order_date: date, project_code: pc, project_name: p.name,
      manager_name: "김성진", due_date: day(due), location: "울림음향 파주 창고", issuer: "울림음향", note: "",
      status: st === "a" ? "승인대기" : "승인완료", vat_mode: "exclusive",
      sent_at: st === "s" ? day(d + 1) + " 10:20:00" : null, sent_to: null, sent_cc: null, created_at: date + " 09:10:00",
      printed_at: null, printed_by: null, revision_count: 0, drafted: st === "r" || st === "s" ? 1 : 0, drafted_at: null, drafted_by: null,
      quoted_at: date + " 08:40:00", quoted_by: "김성진", approval_step: 0 };
    s.orders.push(h);
    const lineIds = lines.map(([name, qty, price], pos) => {
      const it = item(name);
      const unit_price = price ?? it.unit_price;
      const lid = id("line");
      s.lines.push({ id: lid, header_id: h.id, vendor_name: vendor, item_name: name, model: it.model, spec: it.spec, qty, unit_price,
        amount: qty * unit_price, vat_amount: Math.round(qty * unit_price * 0.1), note: "", position: pos, item_id: it.id, vendor_id: s.vendors.find(v => v.name === vendor).id });
      return lid;
    });
    s.events.push({ id: id("event"), kind: "order", ref_id: h.id, occurred_at: h.created_at, event_kind: "order.created", summary: "발주서 작성", actor: "김성진" });
    if (h.sent_at) s.events.push({ id: id("event"), kind: "order", ref_id: h.id, occurred_at: h.sent_at, event_kind: "order.sent", summary: `${vendor} 에 메일 보냄`, actor: "김성진" });
    ins.forEach(([li, qty, dd]) => receive(s, id, h, lineIds[li], qty, day(dd)));
  });
  PLAN.forEach(([pc, name, qty, vendor, status, price, oi], pos) => {
    const it = item(name);
    const pid = id("plan");
    s.plan.push({ id: pid, project_code: pc, item_name: name, spec: it.spec, qty, unit: it.unit, vendor_name: vendor, status, quote_price: price,
      note: "", source: "물량표", position: pos, created_at: day(-30), updated_at: day(-3), gu: "", per: null });
    if (oi != null) s.planOrder.push({ plan_id: pid, order_id: s.orders[oi].id, line_key: name, linked_at: day(-10), linked_by: "김성진" });
  });
  s.milestones.push({ project: "가람시 문화회관 음향 개보수", kind: "설치", planned: day(20), done: null });

  // 구매서 — 발주서 줄을 그대로 옮긴다 (원래 앱의 '구매서 만들기'와 같은 길)
  const addDays = (d, n) => { const t = new Date(d + "T00:00:00Z"); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
  PURCHASES.forEach(([oi, status]) => {
    const o = s.orders[oi];
    const ls = s.lines.filter(l => l.header_id === o.id);
    const got = s.stock.filter(sh => sh.note.startsWith(`발주 ${o.doc_no} `)).map(sh => sh.move_date).sort().pop();
    const buy = got || o.order_date;
    const n = s.purchases.filter(p => p.buy_date === buy).length + 1;
    const v = s.vendors.find(x => x.name === ls[0].vendor_name);
    const h = { id: id("purchase"), doc_no: `BF-${buy.replace(/-/g, "/")}-${String(n).padStart(2, "0")}`, buy_date: buy, project_code: o.project_code, project_name: o.project_name,
      manager_name: "김성진", pay_due: addDays(buy, v?.payment_terms_days || 0), location: o.location, issuer: o.issuer, vat_mode: "exclusive", note: "", status,
      drafted: status === "입고대기" ? 0 : 1, drafted_at: null, drafted_by: null, from_order_ids: String(o.id), auto_generated: 0, created_at: buy + " 15:00:00" };
    s.purchases.push(h);
    ls.forEach((l, pos) => s.plines.push({ id: id("pline"), header_id: h.id, vendor_name: l.vendor_name, item_name: l.item_name, model: l.model, spec: l.spec,
      qty: l.qty, unit_price: l.unit_price, amount: l.amount, vat_amount: l.vat_amount, note: "", position: pos }));
    if (status === "정산") s.payments.push({ id: id("payment"), purchase_id: h.id, pay_date: h.pay_due, amount: ls.reduce((a, l) => a + l.amount + l.vat_amount, 0), method: "계좌이체", note: "", username: "김성진" });
  });

  // 출고 한 건 — 받은 커넥터를 현장으로 (재고 현황의 '출고' 칸이 비지 않게)
  const out = { id: id("stock"), doc_no: `출고-${day(-40)}-1`, move_type: "out", move_date: day(-40), warehouse: "파주 창고", manager_name: "김성진",
    note: "가람시 문화회관 현장", created_at: day(-40) + " 10:00:00", source_purchase_id: null, project_code: "PJ000001", project_name: "가람시 문화회관 음향 개보수" };
  s.stock.push(out);
  [["스피콘 커넥터", "4극", "한결부품", 40], ["XLR 커넥터", "수·암", "한결부품", 20]].forEach(([item_name, spec, vendor_name, qty]) =>
    s.stockLines.push({ id: id("stockLine"), header_id: out.id, vendor_name, item_name, spec, qty, order_line_id: null, inspect_status: null, note: "" }));

  SALES.forEach(([pc, d, due, ls]) => {
    const p = s.projects.find(x => x.code === pc);
    const h = { id: id("sale"), doc_no: `SO-${day(d).replace(/-/g, "/")}-01`, sale_date: day(d), project_code: pc, project_name: p.name, manager_name: "김성진",
      customer_name: p.client_name, due_date: day(due), issuer: "울림음향", vat_mode: "exclusive", status: "진행중" };
    s.sales.push(h);
    ls.forEach(([item_name, amount]) => s.salesLines.push({ id: id("saleLine"), header_id: h.id, item_name, qty: 1, unit_price: amount, amount, vat_amount: amount / 10 }));
  });

  // 지운 전표 하나 — 같은 발주를 두 번 적어 지운 것. '지운 전표'에서 되살려 볼 수 있다
  const dupId = id("order"), dupDate = day(-3);
  const dupLine = { id: id("line"), header_id: dupId, vendor_name: "한결부품", item_name: "XLR 커넥터", model: "XLR-3", spec: "수·암", qty: 30, unit_price: 4500,
    amount: 135000, vat_amount: 13500, note: "", position: 0, item_id: item("XLR 커넥터").id, vendor_id: s.vendors.find(v => v.name === "한결부품").id };
  s.trash.push({ id: id("trash"), kind: "order", ref_id: dupId, doc_no: `BF-${dupDate.replace(/-/g, "/")}-09`, summary: "한결부품 · XLR 커넥터 30 (같은 발주를 두 번 적음)",
    deleted_by: "김성진", deleted_at: dupDate + " 16:40:00",
    data: { header: { id: dupId, doc_no: `BF-${dupDate.replace(/-/g, "/")}-09`, order_date: dupDate, project_code: "PJ000002", project_name: "새빛초 방송설비 교체", manager_name: "김성진",
      due_date: day(14), location: "울림음향 파주 창고", issuer: "울림음향", note: "", status: "승인대기", vat_mode: "exclusive", sent_at: null, sent_to: null, sent_cc: null,
      created_at: dupDate + " 16:20:00", printed_at: null, printed_by: null, revision_count: 0, drafted: 0, drafted_at: null, drafted_by: null, quoted_at: null, quoted_by: null, approval_step: 0 },
      lines: [dupLine], links: [] } });

  // 활동 로그 — 위 기록들이 실제 화면에서 했을 때 남았을 줄 (원래 앱의 감사 로그 모양)
  const log = (at, action, code, detail) => s.audit.push({ id: 0, created_at: at, username: "demo", action, status_code: code, detail });
  for (const o of s.orders) {
    const ls = s.lines.filter(l => l.header_id === o.id);
    log(o.created_at, "POST /orders", 303, `발주서 ${o.doc_no} 생성 · 거래처 ${ls[0].vendor_name} · 라인 ${ls.length}건`);
    if (o.status === "승인완료") log(o.created_at.slice(0, 10) + " 11:30:00", "POST /orders/bulk-approve", 303, `발주서 ${o.doc_no} 결재`);
    if (o.sent_at) log(o.sent_at, `POST /orders/${o.id}/send`, 303, `발주서 ${o.doc_no} 메일 발송 → ${ls[0].vendor_name}`);
  }
  for (const sh of s.stock) log(sh.created_at, sh.move_type === "in" ? `POST /flow/orders/arrival` : "POST /stock-moves", 303, sh.move_type === "in" ? sh.note : `출고 ${sh.doc_no} 생성 · ${sh.note}`);
  for (const p of s.purchases) log(p.created_at, "POST /purchases", 303, `구매서 ${p.doc_no} 생성 · 발주에서 가져옴`);
  log(dupDate + " 16:40:00", "POST /orders/delete", 303, `발주서 BF-${dupDate.replace(/-/g, "/")}-09 삭제 (지운 전표로)`);
  s.audit.sort((a, b) => a.created_at.localeCompare(b.created_at)).forEach(a => (a.id = id("audit")));
  return s;
}

// 입고 한 건: 재고 이동(in) + 진행 기록. 서버(receive)와 첫 데이터가 같은 길로 들어간다
export function receive(s, id, h, lineId, qty, date) {
  const ln = s.lines.find(l => l.id === lineId);
  const n = s.stock.filter(x => x.move_date === date).length + 1;
  const sh = { id: id("stock"), doc_no: `입고-${date}-${n}`, move_type: "in", move_date: date, warehouse: "파주 창고", manager_name: "김성진",
    note: `발주 ${h.doc_no} 입고 ${qty}`, created_at: date + " 14:00:00" };
  s.stock.push(sh);
  s.stockLines.push({ id: id("stockLine"), header_id: sh.id, vendor_name: ln.vendor_name, item_name: ln.item_name, spec: ln.spec, qty, order_line_id: ln.id });
  const got = s.stockLines.filter(x => x.order_line_id === ln.id).reduce((a, x) => a + x.qty, 0);
  s.events.push({ id: id("event"), kind: "order", ref_id: h.id, occurred_at: date + " 14:00:00", event_kind: "arrival.partial",
    summary: `${ln.item_name} ${qty} 입고 (누계 ${got}/${ln.qty})`, actor: "김성진" });
  const all = s.lines.filter(l => l.header_id === h.id).every(l => s.stockLines.filter(x => x.order_line_id === l.id).reduce((a, x) => a + x.qty, 0) >= l.qty);
  if (all) s.events.push({ id: id("event"), kind: "order", ref_id: h.id, occurred_at: date + " 14:00:01", event_kind: "arrival.confirmed", summary: "전량 입고", actor: "김성진" });
}
