// 02-reload-image.js — reload 깜빡임 방지 overlay·첨부 이미지 자동 축소
// app.js 분할본 (원본 78-117행). 파일명 숫자 = 로드 순서 = 실행 순서.
// 래핑 IIFE 가 없어 선언은 전역 공유 — 순서를 바꾸면 참조가 깨진다.
    // --- reload overlay — 페이지 reload 직전 짧은 fade overlay 박아 깜빡임 방지 ---
    // --- reload 뒤 보던 자리 복원 (모달 저장·일괄 버튼 뒤 목록 맨 위로 튀던 것, 2026-11-02) ---
    // 같은 주소로 돌아왔을 때만 복원. 줄 기준 정밀 복원은 흐름 보드(flow-board.js)가 따로 함.
    window.reloadKeepScroll = function () {
      try { sessionStorage.setItem('reload:scroll', JSON.stringify({url: location.href, y: window.scrollY})); } catch (_) {}
      showReloadOverlay();
      setTimeout(() => location.reload(), 80);
    };
    try {
      const s = JSON.parse(sessionStorage.getItem('reload:scroll') || 'null');
      sessionStorage.removeItem('reload:scroll');
      if (s && s.url === location.href && s.y > 0) window.scrollTo(0, s.y);
    } catch (_) {}

    function showReloadOverlay() {
      if (document.getElementById('reload-overlay')) return;
      const o = document.createElement('div');
      o.id = 'reload-overlay';
      o.className = 'reload-overlay';
      document.body.appendChild(o);
      requestAnimationFrame(() => o.classList.add('is-in'));
    }

    // --- 이미지 자동 축소 ---
    // 긴 변이 maxDim 이상이면 비율 유지로 축소 + JPEG 재인코딩(quality).
    // 결과가 원본보다 작아질 때만 반환 (그 외 원본 그대로).
    window.shrinkImageIfNeeded = function (file, maxDim, quality) {
      return new Promise((resolve) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
          URL.revokeObjectURL(url);
          const longSide = Math.max(img.width, img.height);
          if (longSide <= maxDim) { resolve(file); return; }
          const scale = maxDim / longSide;
          const w = Math.round(img.width * scale);
          const h = Math.round(img.height * scale);
          const canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          canvas.toBlob((blob) => {
            if (!blob || blob.size >= file.size) { resolve(file); return; }
            const newName = file.name.replace(/\.\w+$/i, '') + '.jpg';
            const out = new File([blob], newName, { type: 'image/jpeg' });
            resolve(out);
          }, 'image/jpeg', quality);
        };
        img.onerror = () => { URL.revokeObjectURL(url); resolve(file); };
        img.src = url;
      });
    };
