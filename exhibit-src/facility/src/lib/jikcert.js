/* 발급받은 직접생산확인 증명서 PDF 찾기 — PC·폰 직접생산 현황이 같이 쓴다.
 * 증명서는 앱 DB 가 아니라 서류 모음(06_자사 서류\ULMP·ULMI\직접생산확인증명서)에 있다.
 * 파일명에 품목명이 들어 있어야 잡힌다 — 원본 이름 규칙은 Y: 구매부서 폴더 쪽.
 */
import { api, API_BASE } from "./api.js";

// ponytail: 한 번 받은 목록을 새로고침 전까지 씀. 서류 모음 '목록 갱신' 직후엔 새로고침해야 반영
let 캐시 = null;
export const 증명서목록 = () => (캐시 ??= api("/submit-docs")
  .then(d => (d.items || []).filter(x => (x.폴더 || "").endsWith("직접생산확인증명서")))
  .catch(() => { 캐시 = null; return []; }));   // Z: 가 안 보이면 빈 목록 — 단추만 꺼진다

export const 증명서폴더 = (법인) => (법인 === "파주" ? "ULMP" : "ULMI");

// 한 장에 여러 품목이 묶인 증명서도 있어 여럿일 수 있다 — 최신 먼저
const 빈칸뺌 = s => (s || "").replace(/\s/g, "");
export const 증명서찾기 = (목록, 행) => 목록
  .filter(d => d.폴더.includes(증명서폴더(행.법인)) && 빈칸뺌(d.파일).includes(빈칸뺌(행.대상명)))
  .sort((a, b) => String(b["파일 날짜"] || "").localeCompare(String(a["파일 날짜"] || "")));

export const 증명서주소 = d =>
  `${API_BASE}/submit-docs/${d.미리보기 ? "preview" : "file"}?path=${encodeURIComponent(d.경로)}`;
