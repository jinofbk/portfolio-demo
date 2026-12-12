import React, { useEffect, useRef } from "react";

// 서식이 어떻게 인쇄될지 + 등록된 규격이 내용과 맞는지 눈으로 확인한다.
// 서버가 용지 경계·10mm 눈금·내용 범위를 겹쳐 그려 보내준다.
// 모달은 항상 맨 위에서 시작해야 한다. 상자와 배경이 둘 다 스크롤되므로 같이 되돌린다.
// dep 이 바뀌면(다른 대상으로 갈아 열면) 다시 맨 위로.
export function useTopOnOpen(dep) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.scrollTop = 0;
    if (el.parentElement) el.parentElement.scrollTop = 0;
  }, [dep]);
  return ref;
}
