import { useCallback, useState } from "react";
import { errText } from "../lib/api.js";

export function useLoadError() {
  const [loadError, setLoadError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const failLoad = useCallback(e => setLoadError(errText(e)), []);
  const clearLoadError = useCallback(() => setLoadError(""), []);
  const retryLoad = useCallback(() => {
    setLoadError("");
    setAttempt(n => n + 1);
  }, []);
  return { loadError, failLoad, clearLoadError, attempt, retryLoad };
}

export function LoadError({ message, onRetry, onClose }) {
  return <div className="loading" role="alert">
    <p>불러오기 실패: {message}</p>
    <button className="btn" onClick={onRetry}>다시 시도</button>
    {onClose && <button className="btn" onClick={onClose}>닫기</button>}
  </div>;
}
