/* 화면을 실제로 붙이는 곳 — 여기가 esbuild 의 시작점이다.
 *
 * app.jsx 에서 App 만 가져다 쓴다. 앞으로 화면을 여러 파일로 쪼개도
 * 이 파일은 그대로다.
 */
import { createRoot } from "react-dom/client";
import { App } from "./app.jsx";

createRoot(document.getElementById("root")).render(<App />);
