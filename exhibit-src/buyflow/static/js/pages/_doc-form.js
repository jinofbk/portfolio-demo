// 발주서·구매서 폼 공용 엔진.
//
// 두 폼은 헤더 필드 몇 개만 다른 쌍둥이라 같은 로직이 2벌 복제돼 있었고,
// 실제로 "한쪽만 고친" 차이가 생겼다 — 최근 단가 sparkline 이 발주 폼에만
// 붙어 있었다. 파이썬 쪽 documents.py 와 같은 방침으로 공통 로직은 여기
// 한 곳에만 두고, 진짜 다른 것만 페이지 파일에 남긴다.
//
// 쓰는 법:
//   const F = initDocForm(BOOT, { onVendorChange: ... });
// boot 는 <script type="application/json"> 로 서버가 넘긴 값:
//   { itemDetails, projects, isNew, isEmbed }
// 반환값으로 addLine/recalc 등을 넘겨줘 페이지 전용 코드가 쓸 수 있게 한다.
//
// 수주 폼(sales-form.js)은 거래처·단가 hint·일괄적용이 없는 축소판이라
// 아직 여기 합치지 않았다 — 옵션 분기만 늘고 얻는 게 적다.
window.initDocForm = function (boot, opts) {
  opts = opts || {};
  const body = document.getElementById('lines-body');
  const tpl = document.getElementById('line-template');
  // 품목명 → {model, spec, unit_price} 매핑. 품목 선택 시 자동 채움용.
  const itemDetails = boot.itemDetails;

  function renumberRows() {
    // 행의 첫 칸(체크박스 박스) 안 숫자를 1부터 다시 매긴다 — 줄 추가/삭제 후 정렬.
    body.querySelectorAll('tr').forEach((tr, i) => {
      const box = tr.querySelector('.col-line-num .box');
      if (box && !tr.querySelector('.line-check').checked) box.textContent = i + 1;
    });
  }

  function addLine() {
    body.appendChild(tpl.content.cloneNode(true));
    renumberRows();
  }

  function recalc(tr) {
    const qty = parseFloat(tr.querySelector('.qty').value) || 0;
    const price = parseFloat(tr.querySelector('.price').value) || 0;
    const amount = qty * price;
    tr.querySelector('.amount').textContent = amount.toLocaleString();
    // 라인 VAT — 헤더 모드 기반. exclusive: amount*0.1, inclusive: amount - amount/1.1.
    const mode = document.getElementById('vat_mode').value;
    let vat = mode === 'inclusive'
      ? Math.round(amount - amount / 1.1)
      : Math.round(amount * 0.1);
    const vatCell = tr.querySelector('.vat-cell');
    if (vatCell) vatCell.textContent = vat.toLocaleString();
    recalcVatSummary();
  }

  // 모든 라인의 amount(=수량×단가)를 합쳐 VAT 모드에 따라 공급가/VAT/총합 표시
  function recalcVatSummary() {
    let total = 0, qtySum = 0;
    body.querySelectorAll('tr').forEach((tr) => {
      const qty = parseFloat(tr.querySelector('.qty')?.value) || 0;
      const price = parseFloat(tr.querySelector('.price')?.value) || 0;
      total += qty * price;
      qtySum += qty;
    });
    const mode = document.getElementById('vat_mode').value;
    let supply, vat, grand;
    if (mode === 'inclusive') {
      // 입력값이 VAT 포함. 공급가 = total / 1.1
      grand = total;
      supply = Math.round(total / 1.1);
      vat = grand - supply;
    } else {
      // 입력값이 공급가액. VAT는 그 10% 더함
      supply = total;
      vat = Math.round(total * 0.1);
      grand = supply + vat;
    }
    document.getElementById('sum-supply').textContent = supply.toLocaleString();
    document.getElementById('sum-vat').textContent    = vat.toLocaleString();
    document.getElementById('sum-total').textContent  = grand.toLocaleString();
    // 품목 표 하단 합계 행에도 동일 값 반영 (수량합·공급가·부가세·합계금액).
    const ftGrand = document.getElementById('ft-grand');
    if (ftGrand) {
      document.getElementById('ft-qty').textContent    = qtySum.toLocaleString();
      document.getElementById('ft-supply').textContent = supply.toLocaleString();
      document.getElementById('ft-vat').textContent    = vat.toLocaleString();
      ftGrand.textContent = grand.toLocaleString();
    }
  }

  // 엔진이 자동으로 채운 칸에는 표시(data-autofilled)를 남긴다. 품목을 바꿨을 때
  // '엔진이 채운 것'만 지우고 사용자가 직접 친 값은 보존하기 위해서다.
  // (구매서 pay_due 의 data-touched 와 같은 방식)
  const AUTOFILLED = 'input[name="line_model"], input[name="line_spec"], .price';

  function fillAuto(el, value) {
    el.value = value;
    el.dataset.autofilled = '1';
  }

  // 이전 품목에서 자동으로 채운 값을 지운다. 반환값은 단가가 지워졌는지 여부
  // (금액·합계를 다시 계산해야 하므로).
  function clearAutofilled(tr) {
    let priceCleared = false;
    tr.querySelectorAll(AUTOFILLED).forEach((el) => {
      if (el.dataset.autofilled !== '1') return;   // 사용자가 넣은 값은 그대로 둔다
      el.value = '';
      delete el.dataset.autofilled;
      if (el.classList.contains('price')) priceCleared = true;
    });
    return priceCleared;
  }

  // 품목명을 마스터에서 고르면 모델·규격·단가 칸을 자동으로 채운다.
  // 채우기 전에 이전 품목의 자동채움분을 먼저 지운다 — 예전엔 '마스터에 없으면
  // 그냥 return' + '빈 칸일 때만 채움' 이라, 규격 있는 품목에서 없는 품목으로
  // 바꾸면 옛 규격이 그대로 남았다.
  function autofillItemDetails(tr) {
    const itemInput = tr.querySelector('input[name="line_item"]');
    let needsRecalc = clearAutofilled(tr);
    const hit = itemDetails[itemInput.value.trim()];
    if (hit) {
      const modelInput = tr.querySelector('input[name="line_model"]');
      const specInput  = tr.querySelector('input[name="line_spec"]');
      const priceInput = tr.querySelector('.price');
      if (modelInput && !modelInput.value && hit.model) fillAuto(modelInput, hit.model);
      if (specInput  && !specInput.value  && hit.spec)  fillAuto(specInput, hit.spec);
      if (priceInput && !priceInput.value && hit.unit_price) {
        fillAuto(priceInput, hit.unit_price);
        needsRecalc = true;
      }
    }
    if (needsRecalc) recalc(tr);
  }

  // 거래처/품목 입력이 끝나면 최근 단가를 조회해 hint에 띄우고, 단가 칸이 비어 있으면 자동 채움.
  // 입력된 단가가 최근 단가 대비 ±20% 이상 차이면 노랑 경고로.
  async function lookupPrice(tr) {
    const vendor = tr.querySelector('input[name="line_vendor"]').value.trim();
    const item   = tr.querySelector('input[name="line_item"]').value.trim();
    const spec   = (tr.querySelector('input[name="line_spec"]')?.value || '').trim();
    const hint = tr.querySelector('.price-hint');
    const priceInput = tr.querySelector('.price');
    if (!hint || !item) { if (hint) hint.textContent = ''; return; }
    // spec 을 같이 보내 규격 일치 단가 우선 (같은 이름 다른 규격 섞임 방지)
    const url = `/api/last-price?item=${encodeURIComponent(item)}&vendor=${encodeURIComponent(vendor)}&spec=${encodeURIComponent(spec)}`;
    const r = await fetch(url);
    const d = await r.json();
    if (d.found) {
      const src = d.source === 'order' ? '발주' : '구매';
      tr.dataset.lastPrice = d.price;   // price 입력 시 비교에 재사용
      hint.innerHTML = `<span class="price-hint-text">최근: ${d.price.toLocaleString()}원 (${d.date}, ${src})</span>`;
      if (!priceInput.value) {
        fillAuto(priceInput, d.price);   // 품목 바꾸면 같이 지워지도록 표시
        recalc(tr);
      }
      flagPriceDrift(tr);
      // 단가 추이 sparkline — 최근 N건의 단가 시계열 (규격 일치 우선)
      try {
        const hr = await fetch(`/api/price-history?item=${encodeURIComponent(item)}&limit=12&spec=${encodeURIComponent(spec)}`);
        const hist = await hr.json();
        const prices = (hist.rows || []).map((r) => r.unit_price).filter((p) => p > 0).reverse();
        if (prices.length >= 2) {
          hint.insertAdjacentHTML('beforeend', ' ' + buildSparkline(prices));
        }
      } catch (_) {}
    } else {
      tr.dataset.lastPrice = '';
      hint.textContent = '';
      hint.classList.remove('drift-warn');
    }
  }

  function buildSparkline(values) {
    const w = 60, h = 18;
    const min = Math.min(...values), max = Math.max(...values);
    const span = max - min || 1;
    const pts = values.map((v, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - ((v - min) / span) * (h - 2) - 1;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
    const last = values[values.length - 1];
    const cx = w, cy = h - ((last - min) / span) * (h - 2) - 1;
    return `<svg class="price-sparkline" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="1.2"/>
      <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2" fill="currentColor"/>
    </svg>`;
  }

  function flagPriceDrift(tr) {
    const last = parseFloat(tr.dataset.lastPrice || 0);
    const cur  = parseFloat(tr.querySelector('.price')?.value || 0);
    const hint = tr.querySelector('.price-hint');
    if (!hint) return;
    // 별도 배지 span 에만 쓴다 — 예전엔 hint.textContent += 라서 키 입력마다
    // "▲ 25% · ▲ 30%…" 로 누적되고 sparkline SVG 까지 텍스트로 파괴됐다.
    let badge = hint.querySelector('.drift-badge');
    if (!last || !cur) {
      hint.classList.remove('drift-warn');
      badge?.remove();
      return;
    }
    const pct = (cur - last) / last * 100;
    if (Math.abs(pct) >= 20) {
      hint.classList.add('drift-warn');
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'drift-badge';
        hint.appendChild(badge);
      }
      const sign = pct > 0 ? '▲' : '▼';
      badge.textContent = ` · ${sign} ${Math.abs(pct).toFixed(0)}%`;
    } else {
      hint.classList.remove('drift-warn');
      badge?.remove();
    }
  }

  // ── 일괄 적용 바 — 행을 2개 이상 체크했을 때만 노출 (평소엔 표만 보이게) ──
  function updateBulkVis() {
    const bar = document.getElementById('bulk-apply');
    if (!bar) return;
    const n = body.querySelectorAll('.line-check:checked').length;
    bar.classList.toggle('is-active', n >= 2);
  }

  // ── 리스너 ──
  // vat_mode 바뀌면 모든 라인의 VAT 셀 다시 계산.
  document.getElementById('vat_mode')?.addEventListener('change', () => {
    body.querySelectorAll('tr').forEach((tr) => recalc(tr));
  });
  document.getElementById('vat_mode').addEventListener('change', recalcVatSummary);
  document.getElementById('add-line').addEventListener('click', addLine);
  body.addEventListener('input', (e) => {
    // 사용자가 직접 고친 칸은 더 이상 자동채움분이 아니다 — 품목을 바꿔도 보존된다.
    if (e.target.dataset && e.target.dataset.autofilled) delete e.target.dataset.autofilled;
    if (e.target.classList.contains('qty') || e.target.classList.contains('price')) {
      recalc(e.target.closest('tr'));
    }
  });
  body.addEventListener('input', (e) => {
    if (e.target.classList.contains('price')) {
      flagPriceDrift(e.target.closest('tr'));
    }
  });
  body.addEventListener('change', (e) => {
    const tr = e.target.closest('tr');
    if (e.target.matches('input[name="line_item"]')) {
      autofillItemDetails(tr);
    }
    if (e.target.matches('input[name="line_vendor"], input[name="line_item"]')) {
      lookupPrice(tr);
    }
    // 구매서의 결제조건 → pay_due 자동 계산처럼 거래처에 딸린 헤더 필드가 있으면.
    if (opts.onVendorChange && e.target.matches('input[name="line_vendor"]')) {
      opts.onVendorChange();
    }
  });
  body.addEventListener('click', (e) => {
    if (e.target.classList.contains('del')) {
      e.target.closest('tr').remove();
      renumberRows();
      updateBulkVis();
    }
  });
  body.addEventListener('change', (e) => {
    if (e.target.classList.contains('line-check')) updateBulkVis();
  });

  // ── 체크박스: 전체 선택 + 개별 토글 ──
  document.querySelector('.check-all-lines').addEventListener('change', (e) => {
    body.querySelectorAll('.line-check').forEach((c) => { c.checked = e.target.checked; });
    updateBulkVis();
  });

  // ── 일괄 적용: 도구 영역의 빈 값이 아닌 칸만 선택된 행에 복사 ──
  document.getElementById('bulk-apply-btn').addEventListener('click', () => {
    const checked = body.querySelectorAll('.line-check:checked');
    if (checked.length === 0) { notify('먼저 행을 선택해 주세요.', 'warning'); return; }
    const tools = document.querySelectorAll('#bulk-apply [data-target]');
    const updates = {};
    tools.forEach((t) => {
      const v = t.value.trim();
      if (v !== '') updates[t.dataset.target] = v;
    });
    if (Object.keys(updates).length === 0) { notify('적용할 값을 위쪽 칸에 입력하세요.', 'warning'); return; }
    checked.forEach((c) => {
      const tr = c.closest('tr');
      Object.entries(updates).forEach(([name, val]) => {
        const inp = tr.querySelector(`[name="${name}"]`);
        if (!inp) return;
        inp.value = val;
        // 사람이 명시적으로 넣은 값 — 나중에 품목을 바꿔도 지워지면 안 된다.
        delete inp.dataset.autofilled;
      });
      recalc(tr);  // 수량/단가가 바뀌면 금액 갱신
    });
  });

  // 수정 모드면 기존 품목 줄이 이미 있고, 신규 모드면 빈 줄을 깐다.
  // 모달(embed) 진입은 1줄만 — 모달 수직 길이 짧게. 풀페이지는 3줄.
  if (boot.isNew) {
    addLine();
    if (!boot.isEmbed) {
      addLine();
      addLine();
    }
  }
  renumberRows();
  recalcVatSummary();   // 페이지 로드 시 초기 합계 표시

  // 프로젝트 코드↔이름 양방향 자동 채움 (마스터에 등록된 프로젝트만 동작)
  const projects = boot.projects;
  const codeInput = document.getElementById('project_code');
  const nameInput = document.getElementById('project_name');
  codeInput.addEventListener('input', () => {
    const hit = projects.find((p) => p.code === codeInput.value.trim());
    if (hit) nameInput.value = hit.name;
  });
  nameInput.addEventListener('input', () => {
    const hit = projects.find((p) => p.name === nameInput.value.trim());
    if (hit) codeInput.value = hit.code;
  });

  // 자동 저장 draft — 폼에 data-draft-key 가 있을 때만(신규 모드)
  // 공통 JS(core/01-form-draft.js)는 </body> 직전에 실행되므로 이 시점엔 아직 없다 — DOM 완성 뒤에 붙인다.
  const wireDraft = () => window.setupFormDraft?.(document.querySelector('form[data-draft-key]'));
  if (window.setupFormDraft) wireDraft(); else document.addEventListener('DOMContentLoaded', wireDraft);

  // 페이지 전용 코드가 쓸 수 있게 핸들을 돌려준다.
  // autofillItemDetails 는 테스트에서 직접 부르려고 함께 노출한다.
  return { body, addLine, recalc, recalcVatSummary, renumberRows, updateBulkVis,
           autofillItemDetails };
};
