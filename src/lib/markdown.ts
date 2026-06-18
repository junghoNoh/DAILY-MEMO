import { marked } from 'marked';
import DOMPurify from 'dompurify';

/**
 * 마크다운 문자열을 살균된 HTML로 변환한다.
 * marked로 파싱한 뒤 DOMPurify로 위험한 태그/속성을 제거한다(XSS 방지).
 */
export function renderMarkdown(content: string): string {
  const raw = marked.parse(content, { async: false, gfm: true }) as string;
  return DOMPurify.sanitize(raw);
}
