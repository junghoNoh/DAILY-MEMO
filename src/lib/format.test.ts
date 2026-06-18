import { describe, it, expect } from 'vitest';
import { formatShortDate, contentPreview } from './format';

describe('formatShortDate', () => {
  it('유효한 날짜를 M/D 형식으로 변환한다', () => {
    // 로컬 시간 기준(타임존 무관하게 날짜가 바뀌지 않도록 정오 사용)
    expect(formatShortDate('2026-06-18T12:00:00')).toBe('6/18');
    expect(formatShortDate('2026-01-05T12:00:00')).toBe('1/5');
  });

  it('잘못된 날짜 문자열은 빈 문자열을 반환한다', () => {
    expect(formatShortDate('날짜아님')).toBe('');
  });

  it('빈 문자열은 빈 문자열을 반환한다', () => {
    expect(formatShortDate('')).toBe('');
  });
});

describe('contentPreview', () => {
  it('마크다운 기호를 제거하고 평문으로 만든다', () => {
    expect(contentPreview('# 제목\n- 항목')).toBe('제목 항목');
  });

  it('여러 공백/줄바꿈을 하나로 합친다', () => {
    expect(contentPreview('가   나\n\n다')).toBe('가 나 다');
  });

  it('maxLength를 넘으면 말줄임표를 붙인다', () => {
    const result = contentPreview('a'.repeat(100), 10);
    expect(result).toBe('aaaaaaaaaa…');
    expect(result.length).toBe(11);
  });

  it('maxLength 이하면 말줄임표를 붙이지 않는다', () => {
    const result = contentPreview('짧은글', 10);
    expect(result).toBe('짧은글');
    expect(result.endsWith('…')).toBe(false);
  });

  it('빈 내용은 빈 문자열을 반환한다', () => {
    expect(contentPreview('')).toBe('');
  });
});
