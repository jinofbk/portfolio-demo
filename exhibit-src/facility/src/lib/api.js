// 전시관판: 서버 대신 브라우저 안의 가짜 서버(fake/server.js)에 묻는다. 내보내는 이름·오류 모양은 원래 api.js 와 같다.
import { handle, BLOCKED, stickerPreview, labelPreview } from "../../fake/server.js";
import { showSticker, showLabels } from "../../fake/preview.js";

export const API_BASE = "";

export async function api(path, opts = {}) {
  const method = (opts.method || "GET").toUpperCase();
  let body = {};
  if (typeof opts.body === "string") { try { body = JSON.parse(opts.body); } catch (_) { body = {}; } }
  await new Promise(r => setTimeout(r, 60));   // 진짜 서버처럼 한 박자 늦게
  const { status, json } = handle(method, path, body);
  window.dispatchEvent(new CustomEvent("app-netup"));
  if (status >= 400) throw new Error(`API ${status}: ${JSON.stringify(json).slice(0, 200)}`);
  if (status === 204) return null;
  if (opts.as === "blob") throw new Error(`API 503: ${JSON.stringify({ detail: BLOCKED })}`);
  return structuredClone(json);   // 화면이 받은 객체를 고쳐도 가짜 DB 는 그대로
}

// api() 는 `API 400: {"detail":"..."}` 형태로 던진다 — 사람이 읽을 문구만 꺼냄
export function errText(e) {
  const m = /^API (\d+): ([\s\S]*)$/.exec(e.message || "");
  if (!m) return e.message || "알 수 없는 오류";
  if (m[1] === "429") return "시도가 많습니다. 잠시 후 다시 하세요";
  try { return JSON.parse(m[2]).detail || m[2]; } catch (_) { return m[2] || `오류 ${m[1]}`; }
}

// 없어도 화면이 도는 보조 데이터용 .catch — 삼키지 않고 앱 토스트로 알린다
export const loadFail = (무엇) => (e) => {
  window.dispatchEvent(new CustomEvent("app-loadfail", { detail: `${무엇} 불러오기 실패: ${errText(e)}` }));
};

// 원래 서버 주소로 바로 가는 링크(사진·파일·엑셀 내려받기)는 전시관에 없다. 눌러도 이동하지 않고 알림만 띄운다.
const blocked = () => window.dispatchEvent(new CustomEvent("app-loadfail", { detail: BLOCKED }));
document.addEventListener("click", (e) => {
  const a = e.target.closest && e.target.closest("a[href^='/']");
  if (a) { e.preventDefault(); e.stopPropagation(); blocked(); }
}, true);
const open = window.open.bind(window);
// 인쇄 미리보기 두 가지만 화면 안에 그린다: KC 스티커(주소로 바로 엶), 설비 라벨(빈 창을 먼저 열고 나중에 주소를 넣음)
const preview = (url) => {
  const st = stickerPreview(url.replace(/[?&]t=\d+$/, "")), lb = !st && labelPreview(url);
  if (st) showSticker(st); else if (lb) showLabels(lb); else blocked();
};
window.open = (url, ...rest) => {
  // 빈 창 = 라벨 인쇄. 진짜 창 대신 주소만 받아 두는 가짜 창을 준다
  if (url === "" || url == null) return { close() {}, focus() {}, set location(u) { preview(String(u)); } };
  if (typeof url !== "string" || !url.startsWith("/")) return open(url, ...rest);
  preview(url);
  return null;
};
