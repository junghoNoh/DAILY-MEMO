import { useState } from 'react';
import EditorPane from './EditorPane';
import PreviewPane from './PreviewPane';
import styles from './MarkdownEditor.module.css';

interface MarkdownEditorProps {
  content: string;
  onChange: (value: string) => void;
}

type EditorMode = 'edit' | 'preview';

export default function MarkdownEditor({ content, onChange }: MarkdownEditorProps) {
  const [mode, setMode] = useState<EditorMode>('edit');

  return (
    <div className={styles.editor}>
      <div className={styles.tabs} role="tablist" aria-label="에디터 모드">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'edit'}
          className={mode === 'edit' ? `${styles.tab} ${styles.active}` : styles.tab}
          onClick={() => setMode('edit')}
        >
          편집
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'preview'}
          className={mode === 'preview' ? `${styles.tab} ${styles.active}` : styles.tab}
          onClick={() => setMode('preview')}
        >
          미리보기
        </button>
      </div>
      <div className={styles.pane}>
        {mode === 'edit' ? (
          <EditorPane content={content} onChange={onChange} />
        ) : (
          <PreviewPane content={content} />
        )}
      </div>
    </div>
  );
}
