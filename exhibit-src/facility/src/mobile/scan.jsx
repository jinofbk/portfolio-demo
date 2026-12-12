/* 모바일 QR 스캔 — 시안 "Equipment Mobile" 의 SCAN 화면.
 *
 * 왜 '영상'이 아니라 '사진'인가
 * ------------------------------
 * 시안은 카메라 영상 위로 스캔선이 지나가는 화면이다. 그런데 영상 스트림
 * (`getUserMedia`)은 브라우저가 HTTPS 에서만 허용한다. 이 앱은 사내망에서
 * `http://사내서버:8010` 으로 도는 http 라 그 길이 막혀 있다.
 *
 * 대신 **사진 한 장을 찍어 그 이미지에서 코드를 읽는다.**
 *   `<input type="file" capture="environment">`  → 폰 카메라 앱이 열린다 (http 에서도 됨)
 * 정지 이미지라 스트림 권한이 필요 없다.
 *
 * 해독은 둘을 겹쳐 쓴다
 * ---------------------
 * `BarcodeDetector` 는 안드로이드 크롬·ChromeOS 에만 있다. PC 크롬(윈도우)이나
 * iOS 사파리에는 없어서 "지원하지 않습니다"가 떴다. 그래서 **jsQR 을 번들에 넣어**
 * 어디서든 되게 했다 — 순수 자바스크립트 해독기라 브라우저를 가리지 않는다.
 * 브라우저가 BarcodeDetector 를 갖고 있으면 그쪽이 빠르니 먼저 쓰고, 없거나
 * 못 읽으면 jsQR 로 넘어간다.
 *
 * 라벨 QR 에는 `{서버주소}/?eq={설비id}` 가 들어 있다(labels.py).
 */
import React, { useRef, useState } from "react";
import jsQR from "jsqr";

const Icon = {
  back: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M19 12H5M12 19l-7-7 7-7" /></svg>
  ),
  qr: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
         strokeLinecap="round" {...p}>
      <path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3" />
      <rect x="7" y="7" width="4" height="4" /><rect x="13" y="7" width="4" height="4" />
      <rect x="7" y="13" width="4" height="4" /><path d="M13 13h2v2h-2zM15 15h2v2h-2z" />
    </svg>
  ),
};

/** QR 문자열에서 설비 id 를 뽑는다. `...?eq=12` 또는 숫자만 있는 경우 모두 받는다. */
export function 코드에서id(text) {
  if (!text) return null;
  const m = String(text).match(/[?&]eq=(\d+)/);
  if (m) return Number(m[1]);
  const only = String(text).trim();
  return /^\d+$/.test(only) ? Number(only) : null;
}

export function MobileScan({ items, onOpen, onBack, showToast }) {
  const [읽는중, set읽는중] = useState(false);
  const [안내, set안내] = useState("");
  const [번호, set번호] = useState("");
  const [번호오류, set번호오류] = useState(false);
  const fileRef = useRef(null);

  /* 이미지를 캔버스에 그려 픽셀을 꺼낸다 — jsQR 은 원시 픽셀을 받는다.
     폰 사진은 4000px 가 넘어 그대로 넘기면 몇 초씩 걸린다. 긴 변을 1000px 로
     줄인다. QR 은 그 정도 해상도면 충분히 읽힌다. */
  const 픽셀 = (bmp) => {
    const 배 = Math.min(1, 1000 / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width * 배));
    const h = Math.max(1, Math.round(bmp.height * 배));
    const cv = document.createElement("canvas");
    cv.width = w; cv.height = h;
    const ctx = cv.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(bmp, 0, 0, w, h);
    return ctx.getImageData(0, 0, w, h);
  };

  const 사진에서찾기 = async (file) => {
    if (!file) return;
    set읽는중(true); set안내("");
    try {
      const bmp = await createImageBitmap(file);
      let 값 = null;

      // 1) 브라우저가 해독기를 갖고 있으면 그쪽이 빠르다 (안드로이드 크롬)
      if ("BarcodeDetector" in window) {
        try {
          const det = new window.BarcodeDetector({ formats: ["qr_code"] });
          const codes = await det.detect(bmp);
          값 = codes.map(c => c.rawValue).find(Boolean) || null;
        } catch { /* 없는 셈 치고 아래로 넘어간다 */ }
      }
      // 2) 없거나 못 읽었으면 번들에 넣은 jsQR 로. 브라우저를 가리지 않는다
      if (!값) {
        const img = 픽셀(bmp);
        값 = jsQR(img.data, img.width, img.height,
                  { inversionAttempts: "attemptBoth" })?.data || null;
      }
      bmp.close?.();

      const id = 코드에서id(값);
      if (id == null) {
        set안내(값
          ? "이 앱의 라벨 QR 이 아닙니다"
          : "QR 을 못 찾았습니다. 라벨이 화면에 꽉 차게, 흔들리지 않게 다시 찍어보세요");
        return;
      }
      onOpen(id);
    } catch {
      set안내("사진을 읽지 못했습니다. 아래에 관리번호를 입력해도 됩니다");
    } finally { set읽는중(false); }
  };

  const 번호로열기 = () => {
    const k = 번호.trim().toLowerCase();
    if (!k) return;
    const hit = items.find(i =>
      (i.관리번호 || "").toLowerCase() === k ||
      (i.구관리번호 || "").toLowerCase() === k ||
      (i.식별번호 || "").toLowerCase() === k);
    if (hit) { onOpen(hit.id); return; }
    set번호오류(true);
    showToast?.("그 번호의 설비를 찾지 못했습니다");
  };

  return (
    <div className="mob-screen mob-scan">
      <div className="mob-scan-bar">
        <button className="mob-icon" onClick={onBack}><Icon.back width="22" height="22" /></button>
        <div className="mob-scan-t">QR 라벨 스캔</div>
      </div>

      <div className="mob-scan-view">
        <span className="mob-scan-f tl" /><span className="mob-scan-f tr" />
        <span className="mob-scan-f bl" /><span className="mob-scan-f br" />
        <Icon.qr width="52" height="52" />
        <div className="mob-scan-msg">라벨을 찍으면 그 사진에서 QR 을 읽습니다</div>
        {안내 && <div className="mob-scan-warn">{안내}</div>}
      </div>

      <div className="mob-scan-act">
        <button className="mob-scan-shot" disabled={읽는중}
                onClick={() => fileRef.current?.click()}>
          {읽는중 ? "읽는 중…" : "라벨 찍어서 열기"}
        </button>
        <input ref={fileRef} type="file" accept="image/*" capture="environment" hidden
               onChange={ev => { 사진에서찾기(ev.target.files[0]); ev.target.value = ""; }} />
      </div>

      <div className="mob-scan-manual">
        <div className="mob-scan-ml">관리번호로 열기</div>
        <div className="mob-scan-row">
          <input value={번호} placeholder="예: 전-계-012"
                 autoCapitalize="none" autoCorrect="off" spellCheck={false}
                 onChange={e => { set번호(e.target.value); set번호오류(false); }}
                 onKeyDown={e => { if (e.key === "Enter") 번호로열기(); }}
                 className={번호오류 ? "bad" : ""} />
          <button onClick={번호로열기}>열기</button>
        </div>
        <div className="mob-scan-hint">
          폰 카메라 앱으로 라벨 QR 을 비춰도 이 앱이 바로 열립니다
        </div>
      </div>
    </div>
  );
}
