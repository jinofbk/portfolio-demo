// 06-multitab.js — 다중 탭 동시 편집 경고 (BroadcastChannel)
// app.js 분할본 (원본 402-443행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // --- 다중 탭 동시 편집 경고 (BroadcastChannel) ---
    // 같은 브라우저의 다른 탭/창에서 같은 발주서/구매서를 편집하면
    // 두 번째 탭에 토스트로 경고. 같은 사용자가 실수로 두 곳에서 수정해
    // 한쪽이 덮어쓰는 사고 방지. 다른 PC/사용자는 별도 메커니즘 필요(미구현).
    (function setupEditLock() {
      if (!('BroadcastChannel' in window)) return;
      // 페이지 URL 에서 편집 리소스 식별 (모달 안 iframe 의 URL).
      const path = window.location.pathname;
      const m = path.match(/^\/(orders|purchases)\/(\d+)\/edit$/);
      if (!m) return;
      const resource = `${m[1]}:${m[2]}`;
      const ch = new BroadcastChannel('buyflow-edit-lock');
      // 1) 이미 같은 리소스 편집 중인 다른 탭에 ping
      ch.postMessage({ type: 'open', resource, ts: Date.now() });
      // 2) 다른 탭에서 ping 받으면 → "다른 탭에서 편집 중" 경고
      let alreadyWarned = false;
      ch.addEventListener('message', (e) => {
        if (e.data?.resource !== resource) return;
        if (e.data.type === 'open' && !alreadyWarned) {
          alreadyWarned = true;
          if (window.top?.toast) {
            window.top.toast({
              msg: '다른 탭에서 이 문서를 편집 중입니다. 마지막 저장만 반영됩니다.',
              kind: 'warning',
              duration: 8000,
            });
          }
          // 응답으로 자기도 열려있다고 알림 — 양쪽 모두 경고
          ch.postMessage({ type: 'already-open', resource, ts: Date.now() });
        } else if (e.data.type === 'already-open' && !alreadyWarned) {
          alreadyWarned = true;
          if (window.top?.toast) {
            window.top.toast({
              msg: '이 문서가 다른 탭에서 이미 열려 있습니다.',
              kind: 'warning',
              duration: 8000,
            });
          }
        }
      });
    })();
