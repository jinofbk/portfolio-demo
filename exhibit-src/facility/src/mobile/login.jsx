/* 모바일 로그인 — 시안 "Equipment Mobile" 의 LOGIN 화면.
 *
 * 위쪽은 검은 판(장식 원 두 개 + 주황 사각 + 큰 제목), 아래는 흰 바탕에
 * 대문자 작은 라벨을 단 입력칸 둘. PC 로그인 화면과 구조가 달라 CSS 만으로는
 * 안 되고 화면을 따로 둔다.
 *
 * 로그인 처리 자체는 PC 와 같다 — 같은 API, 같은 오류 문구.
 */
import React, { useState } from "react";
import { api } from "../lib/api.js";

export function MobileLogin({ onLogin }) {
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!id || !pw) { setErr("아이디와 비밀번호를 입력하세요"); return; }
    setBusy(true); setErr("");
    try {
      const me = await api("/auth/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 아이디: id, 비밀번호: pw }),
      });
      onLogin(me);
    } catch (e) {
      setErr(/429/.test(e.message)
        ? "로그인 시도가 많습니다. 잠시 후 다시 시도하세요"
        : /401/.test(e.message)
          ? "아이디 또는 비밀번호가 올바르지 않습니다"
          : e.message);
    } finally { setBusy(false); }
  };
  const onKey = (e) => { if (e.key === "Enter") submit(); };

  return (
    <div className="mob-screen mob-login">
      <div className="mob-login-top">
        <span className="mob-login-c1" />
        <span className="mob-login-c2" />
        <span className="mob-login-mark" />
        <div className="mob-login-h1">설비관리</div>
        <div className="mob-login-sub">직접생산 · 교정 · 인증 통합관리</div>
        <div className="mob-login-ver mono">울림음향 · 사내 전용</div>
      </div>

      <div className="mob-login-body">
        <label className="mob-login-f">
          <span>아이디</span>
          <input value={id} placeholder="아이디" autoFocus
                 autoComplete="username" autoCapitalize="none"
                 autoCorrect="off" spellCheck={false}
                 onChange={e => setId(e.target.value)} onKeyDown={onKey} />
        </label>
        <label className="mob-login-f">
          <span>비밀번호</span>
          <input type="password" value={pw} placeholder="비밀번호"
                 autoComplete="current-password" autoCapitalize="none"
                 autoCorrect="off" spellCheck={false}
                 onChange={e => setPw(e.target.value)} onKeyDown={onKey} />
        </label>
        {err && <div className="mob-login-err">{err}</div>}
        <button className="mob-login-btn" disabled={busy} onClick={submit}>
          {busy ? "확인 중…" : "로그인"}
        </button>
        <div className="mob-login-foot">계정 문의는 관리자에게</div>
      </div>
    </div>
  );
}
