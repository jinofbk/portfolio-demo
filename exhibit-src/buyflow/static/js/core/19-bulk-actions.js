// 19-bulk-actions.js — 기안 체크 토글·일괄 기안·일괄 삭제
// app.js 분할본 (원본 1994-2409행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // --- 기안 체크 토글 (.draft-toggle 버튼) ---
    // 클릭 즉시 서버에 POST → JSON 응답으로 새 상태 + effective_status 받음.
    // 같은 행의 .col-status pill 도 즉시 갱신 — F5 없이 결재대기→발주준비 등 반영.
    // 발주서 기안은 from_order_ids 로 연결된 구매서 측 행도 자동 갱신.
    // effective_status → pill 클래스/라벨 매핑(routes/_shared.py 의 ORDER_STATUS_LABEL·ORDER_STATUS_PILL 과 같게).
    const ES_LABEL = {
      awaiting: '결재대기', approved: '결재완료', ready: '발주준비',
      ordered: '발주완료', partial: '부분입고', received: '구매서 작성',
    };
    const ES_PILL = {
      awaiting: 'pill-warning', approved: 'pill-navy', ready: 'pill-primary',
      ordered: 'pill-info', partial: 'pill-orange', received: 'pill-success',
    };
    function updateRowStatusPill(tr, es) {
      if (!tr || !es) return;
      const pill = tr.querySelector('.col-status .pill');
      if (!pill) return;
      Object.values(ES_PILL).forEach((c) => pill.classList.remove(c));
      pill.classList.add(ES_PILL[es] || 'pill-neutral');
      pill.textContent = ES_LABEL[es] || es;
    }
    document.addEventListener('click', async (e) => {
      const btn = e.target.closest('.draft-toggle');
      if (!btn) return;
      e.preventDefault();
      const id = btn.dataset.id;
      const kind = btn.dataset.kind;   // 'orders' | 'purchases'
      if (!id || !kind) return;
      const wasOn = btn.classList.contains('is-on');
      // 낙관적 토글
      btn.classList.toggle('is-on', !wasOn);
      btn.textContent = !wasOn ? '✓' : '○';
      btn.disabled = true;
      try {
        const r = await fetch(`/${kind}/${id}/drafted/toggle`, { method: 'POST' });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const data = await r.json();
        const isOn = !!data.drafted;
        btn.classList.toggle('is-on', isOn);
        btn.textContent = isOn ? '✓' : '○';
        btn.title = isOn ? '기안 표시됨 — 클릭하면 해제' : '그룹웨어 기안 표시';
        // 같은 행의 상태 pill 갱신 (발주서 응답에만 effective_status 있음).
        if (data.effective_status) {
          updateRowStatusPill(btn.closest('tr'), data.effective_status);
        }
      } catch (err) {
        // 실패 → 원복
        btn.classList.toggle('is-on', wasOn);
        btn.textContent = wasOn ? '✓' : '○';
        notify('기안 표시 저장 실패: ' + err);
      } finally {
        btn.disabled = false;
      }
    });

    // --- 일괄 기안 표시 (#bulk-drafted 버튼) ---
    // data-url 로 POST 대상 라우트 지정(/orders/bulk-drafted 또는 /purchases/bulk-drafted).
    // 선택된 ID 들을 ids 로, drafted=1 로 보냄. 서버는 redirect 응답.
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('#bulk-drafted');
      if (!btn) return;
      const ids = [...document.querySelectorAll('.row-check:checked')].map((c) => c.value);
      if (ids.length === 0) { notify('먼저 선택하세요.', 'warning'); return; }
      const body = new URLSearchParams({ids: ids.join(','), drafted: '1'});
      fetch(btn.dataset.url, { method: 'POST', body }).then(() => reloadKeepScroll());
    });

    // --- 일괄 삭제 (#bulk-delete 버튼, data-kind="orders" 또는 "purchases") ---
    // confirm 대신 토스트의 "되돌리기" 버튼으로 5초 보류 → 시간 초과 시 실제 삭제.
    // (클릭하면 즉시 행 숨김. 5초가 지나 실제로 지운 뒤에는 '지운 전표' 화면 /trash 에서 되살린다.)
    document.addEventListener('click', async (e) => {
      const btn = e.target.closest('#bulk-delete');
      if (!btn) return;
      const checks = [...document.querySelectorAll('.row-check:checked')];
      if (checks.length === 0) {
        notify('삭제할 행을 먼저 선택하세요.', 'warning');
        return;
      }
      const ids = checks.map((c) => c.value);
      const kind = btn.dataset.kind;
      // 행 즉시 숨김 (사용자 시각적으로 사라짐) — 되돌리기 시 복원.
      const rows = checks.map((c) => c.closest('tr')).filter(Boolean);
      rows.forEach((tr) => { tr.style.display = 'none'; });
      let cancelled = false;
      const t = window.toast?.({
        msg: `${ids.length}건 삭제 (5초 안에 되돌리기 가능)`,
        duration: 5000,
        kind: 'warning',
        undo: () => {
          cancelled = true;
          rows.forEach((tr) => { tr.style.display = ''; });
        },
      });
      // 5초 후 실제 삭제. 토스트 dismiss 도 함께 fire 됨.
      let flushed = false;
      const doDelete = () => {
        if (cancelled || flushed) return;
        flushed = true;
        return Promise.all(
          ids.map((id) => fetch(`/${kind}/${id}/delete`,
                                { method: 'POST', keepalive: true }))
        );
      };
      setTimeout(async () => {
        if (cancelled || flushed) return;
        await doDelete();
        reloadKeepScroll();
      }, 5100);
      // 보류 중 페이지 이탈 — 예전엔 삭제가 조용히 취소되어 재진입 시
      // "삭제했던" 행이 되살아났다. keepalive fetch 로 이탈 시에도 실행.
      window.addEventListener('pagehide', doDelete, { once: true });
    });

    // =========================================================
    // 컬럼 설정 통합 — 폭(드래그) · 표시/숨김 · 순서(↑↓) · 서버 저장.
    //  - data-cols-key 있는 표: 사용자별 서버 저장(user_setting) + localStorage 캐시.
    //    어느 PC 에서 로그인해도 같은 설정. 서버 기록 없으면 localStorage 를 1회 이관.
    //  - 순서 변경은 .list-table 만 (rpt-table 은 colspan 소계 행 때문에 제외).
    //  - 진입점: 헤더 우클릭 또는 마지막 헤더 셀의 설정 버튼.
    //  - 리사이저 더블클릭 → 그 컬럼 폭 초기화. Shift+헤더 더블클릭 → 전체 폭 리셋.
    // =========================================================
    (function setupTableColumns() {
      const tables = document.querySelectorAll(
        'table.list-table:not(.no-resize), '
        + 'table.rpt-table:not(.no-resize), '
        + 'table.lines-table:not(.no-resize)'
      );
      const readJson = (k, fallback) => {
        try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch (_) { return fallback; }
      };
      tables.forEach((tbl, tblIdx) => {
        tbl.classList.add('resizable-table');
        const ths = [...tbl.querySelectorAll('thead th')];
        if (!ths.length) return;
        ths.forEach((th, i) => {
          th.dataset.origIdx = i;
          th.dataset.baseWidth = th.style.width || '';
        });
        const scope = tbl.dataset.colsKey || '';
        const wKey = scope ? 'colWidths:' + scope
          : 'tableCols:' + location.pathname + ':' + (tbl.id || 'tbl' + tblIdx);
        const hKey = scope ? 'colHidden:' + scope : '';
        const oKey = scope ? 'colOrder:' + scope : '';
        const colKey = (th) => th.dataset.col || ('idx' + th.dataset.origIdx);
        const canOrder = !!scope && tbl.classList.contains('list-table');

        let widths = readJson(wKey, {});
        let hidden = hKey ? readJson(hKey, {}) : {};
        let order = oKey ? readJson(oKey, null) : null;

        // ---- 적용 함수들 ----
        function applyWidths() {
          ths.forEach((th) => {
            const v = widths[colKey(th)];
            th.style.width = v ? v + 'px' : th.dataset.baseWidth;
          });
        }
        function setColDisplay(th, hide) {
          const pos = [...th.parentNode.children].indexOf(th);
          th.style.display = hide ? 'none' : '';
          tbl.querySelectorAll('tbody tr').forEach((tr) => {
            if (tr.children.length !== ths.length) return; // colspan 행 skip
            const cell = tr.children[pos];
            if (cell) cell.style.display = hide ? 'none' : '';
          });
        }
        function applyHidden() {
          ths.forEach((th) => setColDisplay(th, !!hidden[th.dataset.origIdx]));
        }
        function applyOrder() {
          if (!canOrder || !Array.isArray(order) || !order.length) return;
          const rows = [...tbl.querySelectorAll('tr')];
          for (let target = 0; target < order.length; target++) {
            const cur = [...tbl.querySelectorAll('thead th')]
              .findIndex((th) => +th.dataset.origIdx === order[target]);
            if (cur === -1 || cur === target) continue;
            rows.forEach((tr) => {
              const cells = tr.children;
              if (cells.length !== ths.length) return;
              tr.insertBefore(cells[cur], cells[target]);
            });
          }
        }

        // ---- 저장 (localStorage + 서버) ----
        let saveT;
        let pendingSave = false;   // 디바운스 대기 중 페이지 이탈 대비
        let userDirty = false;     // 로드 후 사용자가 조작했는지 — 서버 응답 레이스 방지
        function saveServer() {
          if (!scope) return;
          pendingSave = true;
          clearTimeout(saveT);
          saveT = setTimeout(() => {
            pendingSave = false;
            fetch('/api/user-settings/columns/' + encodeURIComponent(scope), {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ value: { widths, hidden, order: order || [] } }),
            }).catch(() => {});
          }, 600);
        }
        // 디바운스 600ms 안에 링크 클릭·새로고침하면 서버 저장이 유실되던
        // 레이스 — 이탈 시 sendBeacon 은 PUT 불가라 keepalive fetch 로 flush.
        window.addEventListener('pagehide', () => {
          if (!scope || !pendingSave) return;
          clearTimeout(saveT);
          pendingSave = false;
          try {
            fetch('/api/user-settings/columns/' + encodeURIComponent(scope), {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ value: { widths, hidden, order: order || [] } }),
              keepalive: true,
            }).catch(() => {});
          } catch (_) {}
        });
        function persist() {
          userDirty = true;
          localStorage.setItem(wKey, JSON.stringify(widths));
          if (hKey) localStorage.setItem(hKey, JSON.stringify(hidden));
          if (oKey) localStorage.setItem(oKey, JSON.stringify(order || []));
          saveServer();
        }

        // ---- 서버 설정 로드 (localStorage 를 먼저 적용해 깜빡임 최소화) ----
        applyOrder(); applyWidths(); applyHidden();
        if (scope) {
          fetch('/api/user-settings/columns/' + encodeURIComponent(scope))
            .then((r) => r.json())
            .then((j) => {
              // 로드 직후 사용자가 이미 조작했다면 늦게 온 서버 값으로
              // 방금 조작을 되돌리지 않는다(사용자 조작이 우선, 곧 서버에 저장됨).
              if (userDirty) return;
              if (j && j.value) {
                if (j.value.widths) widths = j.value.widths;
                if (j.value.hidden) hidden = j.value.hidden;
                if (canOrder && Array.isArray(j.value.order) && j.value.order.length) {
                  order = j.value.order;
                }
                localStorage.setItem(wKey, JSON.stringify(widths));
                if (hKey) localStorage.setItem(hKey, JSON.stringify(hidden));
                if (oKey) localStorage.setItem(oKey, JSON.stringify(order || []));
                applyOrder(); applyWidths(); applyHidden();
              } else if (Object.keys(widths).length || Object.keys(hidden).length || (order && order.length)) {
                saveServer();  // 서버 기록 없음 → 현재 로컬 설정 1회 이관 (빈 설정은 보내지 않음 — 폰에서 열기만 해도 PC 설정을 빈 값으로 덮던 것)
              }
            })
            .catch(() => {});
        }

        // ---- 리사이저 ----
        ths.forEach((th) => {
          const ck = colKey(th);
          const r = document.createElement('span');
          r.className = 'col-resizer';
          r.title = '드래그로 폭 조절 · 더블클릭으로 초기화';
          th.appendChild(r);
          r.addEventListener('mousedown', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const startX = e.pageX;
            const startW = th.offsetWidth;
            r.classList.add('is-dragging');
            document.body.classList.add('is-col-resizing');
            const onMove = (ev) => {
              const w = Math.max(40, startW + (ev.pageX - startX));
              th.style.width = w + 'px';
            };
            const onUp = () => {
              document.removeEventListener('mousemove', onMove);
              document.removeEventListener('mouseup', onUp);
              r.classList.remove('is-dragging');
              document.body.classList.remove('is-col-resizing');
              widths[ck] = th.offsetWidth;
              persist();
            };
            document.addEventListener('mousemove', onMove);
            document.addEventListener('mouseup', onUp);
          });
          r.addEventListener('dblclick', (e) => {
            e.preventDefault();
            e.stopPropagation();
            delete widths[ck];
            th.style.width = th.dataset.baseWidth;
            persist();
          });
        });

        // ---- Shift+헤더 더블클릭 → 전체 폭 리셋 ----
        const thead = tbl.querySelector('thead');
        thead?.addEventListener('dblclick', (e) => {
          if (e.target.closest('.col-resizer')) return;
          if (!e.target.closest('th')) return;
          if (!e.shiftKey) return;
          widths = {};
          applyWidths();
          persist();
        });

        // ---- 설정 버튼 진입점 + 우클릭 메뉴 ----
        function openMenu(x, y) {
          document.querySelectorAll('.col-vis-menu').forEach((m) => m.remove());
          const menu = document.createElement('div');
          menu.className = 'col-vis-menu';
          menu.style.left = x + 'px';
          menu.style.top = y + 'px';
          renderMenu(menu);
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
        }
        function renderMenu(menu) {
          menu.innerHTML = '<div class="col-vis-title">컬럼 설정'
            + (scope ? ' <span class="col-vis-sync" title="서버에 저장 — 어느 PC 에서든 유지">(서버 저장)</span>' : '')
            + '</div>';
          // 현재 DOM 순서대로 나열
          [...tbl.querySelectorAll('thead th')].forEach((th, pos, arr) => {
            const label = (th.textContent || '').trim() || `컬럼 ${pos + 1}`;
            const row = document.createElement('div');
            row.className = 'col-vis-row';
            const isHidden = !!hidden[th.dataset.origIdx];
            row.innerHTML = `
              <label style="display:flex; align-items:center; gap:8px; flex:1; cursor:pointer">
                <input type="checkbox" ${isHidden ? '' : 'checked'}><span>${label}</span>
              </label>
              ${canOrder ? `
              <button type="button" class="col-move" data-dir="-1" ${pos === 0 ? 'disabled' : ''}>↑</button>
              <button type="button" class="col-move" data-dir="1" ${pos === arr.length - 1 ? 'disabled' : ''}>↓</button>
              ` : ''}`;
            row.querySelector('input').addEventListener('change', (e) => {
              if (e.target.checked) delete hidden[th.dataset.origIdx];
              else hidden[th.dataset.origIdx] = true;
              applyHidden();
              persist();
            });
            row.querySelectorAll('.col-move').forEach((btn) => {
              btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const dir = +btn.dataset.dir;
                const cur = [...tbl.querySelectorAll('thead th')];
                const from = cur.indexOf(th);
                const to = from + dir;
                if (to < 0 || to >= cur.length) return;
                order = cur.map((t) => +t.dataset.origIdx);
                [order[from], order[to]] = [order[to], order[from]];
                applyOrder();
                persist();
                renderMenu(menu);  // 새 순서로 다시 그림
              });
            });
            menu.appendChild(row);
          });
          const foot = document.createElement('div');
          foot.style.cssText = 'display:flex; gap:4px; margin-top:4px';
          const showAll = document.createElement('button');
          showAll.type = 'button';
          showAll.className = 'col-vis-reset';
          showAll.textContent = '전체 표시';
          showAll.addEventListener('click', () => {
            hidden = {};
            applyHidden();
            persist();
            renderMenu(menu);
          });
          foot.appendChild(showAll);
          if (canOrder) {
            const resetOrder = document.createElement('button');
            resetOrder.type = 'button';
            resetOrder.className = 'col-vis-reset';
            resetOrder.textContent = '순서 초기화';
            resetOrder.addEventListener('click', () => {
              order = ths.map((_, i) => i);
              applyOrder();
              order = null;
              persist();
              renderMenu(menu);
            });
            foot.appendChild(resetOrder);
          }
          menu.appendChild(foot);
        }
        thead?.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          openMenu(e.pageX, e.pageY);
        });
        // ⚙ 버튼 — 마지막 헤더 셀 우측
        if (scope) {
          const lastTh = ths[ths.length - 1];
          const gear = document.createElement('button');
          gear.type = 'button';
          gear.className = 'col-settings-gear';
          gear.title = '컬럼 설정 (표시·순서·폭)';
          gear.innerHTML = '<span class="i i-settings"></span>';
          gear.addEventListener('click', (e) => {
            e.stopPropagation();
            const r = gear.getBoundingClientRect();
            openMenu(r.left + window.scrollX - 180, r.bottom + window.scrollY + 4);
          });
          lastTh.style.position = 'relative';
          lastTh.appendChild(gear);
        }
      });
    })();
