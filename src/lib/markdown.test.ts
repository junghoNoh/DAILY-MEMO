import { describe, it, expect } from 'vitest';
import { renderMarkdown } from './markdown';

describe('renderMarkdown', () => {
  describe('정상 변환', () => {
    it('제목을 h1으로 변환한다', () => {
      expect(renderMarkdown('# 안녕')).toContain('<h1>안녕</h1>');
    });

    it('굵게(**)를 strong으로 변환한다', () => {
      expect(renderMarkdown('**굵게**')).toContain('<strong>굵게</strong>');
    });

    it('목록을 li로 변환한다', () => {
      const html = renderMarkdown('- 하나\n- 둘');
      expect(html).toContain('<li>하나</li>');
      expect(html).toContain('<li>둘</li>');
    });

    it('GFM 표를 table로 변환한다', () => {
      const md = ['| A | B |', '| - | - |', '| 1 | 2 |'].join('\n');
      const html = renderMarkdown(md);
      expect(html).toContain('<table>');
      expect(html).toContain('<td>1</td>');
    });

    it('빈 문자열은 빈 문자열을 반환한다', () => {
      expect(renderMarkdown('')).toBe('');
    });
  });

  describe('보안/에러 케이스', () => {
    it('script 태그를 제거한다', () => {
      const html = renderMarkdown('안전한 텍스트<script>alert(1)</script>');
      expect(html).not.toContain('<script>');
      expect(html).toContain('안전한 텍스트');
    });

    it('이미지의 onerror 핸들러를 제거한다', () => {
      const html = renderMarkdown('<img src="x" onerror="alert(1)">');
      expect(html).not.toContain('onerror');
    });

    it('javascript: 링크를 무력화한다', () => {
      const html = renderMarkdown('[클릭](javascript:alert(1))');
      expect(html).not.toContain('javascript:alert');
    });
  });
});
