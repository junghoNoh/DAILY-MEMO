import { useMemo } from 'react';
import { renderMarkdown } from '../../lib/markdown';
import styles from './PreviewPane.module.css';

interface PreviewPaneProps {
  content: string;
}

export default function PreviewPane({ content }: PreviewPaneProps) {
  const html = useMemo(() => renderMarkdown(content), [content]);

  return (
    <div className={styles.preview} aria-label="마크다운 미리보기">
      {content.trim() ? (
        <div className={styles.markdown} dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <p className={styles.placeholder}>미리보기가 여기에 표시됩니다.</p>
      )}
    </div>
  );
}
