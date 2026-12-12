// 발주 목록 — 선택 행 개수·합계 금액 실시간 요약.
// orders_list.html 인라인에서 분리 (순수 이동).
  // 선택 개수·합계·전체 선택·선택해제는 core/10-row-select.js (발주·구매 공통).

  // 일괄 승인 — 선택된 ID 를 POST.
  document.getElementById('bulk-approve').addEventListener('click', async () => {
    const ids = [...document.querySelectorAll('.row-check:checked')].map((c) => c.value);
    if (ids.length === 0) { notify('발주서를 먼저 선택하세요.', 'warning'); return; }
    if (!(await appConfirm(`${ids.length}건을 '결재완료' 로 변경할까요?`))) return;
    const body = new URLSearchParams({ids: ids.join(',')});
    const r = await fetch('/orders/bulk-approve', { method: 'POST', body }).catch(() => null);
    if (!r || !r.ok) { notify(r && r.status === 403 ? '결재는 부서장 계정만 할 수 있습니다.' : '일괄 결재 실패 — 다시 시도하세요.'); return; }
    // 결재선(설정 › 결재선)이 있으면 서버가 결과를 알려 준다. 없으면 전처럼 목록으로 돌려보냄(JSON 아님).
    const d = await r.clone().json().catch(() => null);
    if (d && (d.stepped || (d.blocked && d.blocked.length))) {
      const lines = [];
      if (d.approved) lines.push(`결재완료 ${d.approved}건`);
      if (d.stepped) lines.push(`다음 결재자에게 넘어감 ${d.stepped}건`);
      if (d.blocked.length) lines.push(`내 차례가 아니라 그대로 둔 것 ${d.blocked.length}건: ` + d.blocked.slice(0, 5).map((b) => b.doc_no).join(', ') + (d.blocked.length > 5 ? ' …' : ''));
      await appAlert(lines.join('\n'));
    }
    reloadKeepScroll();
  });

  // 결재 취소 — 결재완료 → 결재대기. 메일을 이미 보낸 것은 서버가 빼고, 몇 건 바뀌었는지 알려 준다.
  document.getElementById('bulk-unapprove').addEventListener('click', async () => {
    const ids = [...document.querySelectorAll('.row-check:checked')].map((c) => c.value);
    if (ids.length === 0) { notify('발주서를 먼저 선택하세요.', 'warning'); return; }
    if (!(await appConfirm(`${ids.length}건의 결재를 취소해 '결재대기' 로 되돌릴까요?`))) return;
    const body = new URLSearchParams({ids: ids.join(','), undo: '1'});
    const r = await fetch('/orders/bulk-approve', { method: 'POST', body }).catch(() => null);
    if (!r || !r.ok) { notify(r && r.status === 403 ? '결재 취소는 부서장 계정만 할 수 있습니다.' : '결재 취소 실패 — 다시 시도하세요.'); return; }
    const d = await r.json();
    if (d.changed < d.asked) await appAlert(`${d.changed}건 되돌림. 나머지 ${d.asked - d.changed}건은 결재완료가 아니거나 이미 메일을 보낸 발주서입니다.`);
    reloadKeepScroll();
  });

  // (인쇄 아이콘 = 미리보기 열기. '인쇄됨' 표시는 미리보기에서 [인쇄]를
  //  눌러 print-mark 가 기록된 뒤, 다음 목록 로드 때 반영된다.)

  // 메일 일괄 발송 — /orders/bulk-send/form 을 모달 iframe 으로 열어
  // 거래처별 받는메일·제목·본문·CC 설정 후 POST. base.html 의 openEditModal
  // 헬퍼를 써야 modalInitialLoad 플래그가 같이 set 되어 iframe load 직후
  // 모달이 닫히는 버그를 피한다.
  document.getElementById('bulk-send').addEventListener('click', () => {
    const ids = [...document.querySelectorAll('.row-check:checked')].map((c) => c.value);
    if (ids.length === 0) { notify('발주서를 먼저 선택하세요.', 'warning'); return; }
    const idsStr = ids.join(',');
    const url = '/orders/bulk-send/form?embed=1&ids=' + encodeURIComponent(idsStr);
    if (typeof window.openEditModal !== 'function' || !window.openEditModal(url)) {
      window.open(url, '_blank');
    }
  });

  // 일괄 수정 — 선택 전표의 헤더 필드·거래처를 모달 폼에서 한 번에 변경.
  document.getElementById('bulk-edit').addEventListener('click', () => {
    const ids = [...document.querySelectorAll('.row-check:checked')].map((c) => c.value);
    if (ids.length === 0) { notify('발주서를 먼저 선택하세요.', 'warning'); return; }
    const url = '/orders/bulk-edit/form?embed=1&ids=' + encodeURIComponent(ids.join(','));
    if (typeof window.openEditModal !== 'function' || !window.openEditModal(url)) {
      window.open(url, '_blank');
    }
  });

  // 선택된 발주서들을 합쳐 구매서 신규 폼으로 이동.
  document.getElementById('bulk-to-purchase').addEventListener('click', () => {
    const ids = [...document.querySelectorAll('.row-check:checked')].map((c) => c.value);
    if (ids.length === 0) { notify('발주서를 먼저 선택하세요.', 'warning'); return; }
    const url = '/purchases/new?from_orders=' + encodeURIComponent(ids.join(','));
    if (window.top !== window) { window.top.location = url; } else { window.location = url; }
  });
