/** 카테고리에 지정할 수 있는 프리셋 색상 팔레트(값 + 사람이 읽는 이름). */
export const CATEGORY_COLORS = [
  { value: '#d44848', label: '빨강' },
  { value: '#e0822f', label: '주황' },
  { value: '#e0b62f', label: '노랑' },
  { value: '#3aa657', label: '초록' },
  { value: '#3b6fd4', label: '파랑' },
  { value: '#8b5cf6', label: '보라' },
] as const;

/** 색상이 지정되지 않은 카테고리의 기본 표시 색상. */
export const DEFAULT_CATEGORY_COLOR = '#9ca3af';
