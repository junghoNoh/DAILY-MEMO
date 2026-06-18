/** ISO 날짜를 'M/D' 형식의 한국어 짧은 표기로 변환한다. */
export function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

/** 마크다운 본문에서 목록 미리보기용 평문을 추출한다. */
export function contentPreview(content: string, maxLength = 60): string {
  const plain = content
    .replace(/[#>*_`~-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return plain.length > maxLength ? plain.slice(0, maxLength) + '…' : plain;
}
