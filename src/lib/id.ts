/** 고유 ID 생성 래퍼. 테스트/구형 환경 대비 폴백 포함. */
export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  // 폴백: 충분히 고유한 문자열
  return 'id-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
}
