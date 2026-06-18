import styles from './EditorPane.module.css';

interface EditorPaneProps {
  content: string;
  onChange: (value: string) => void;
}

export default function EditorPane({ content, onChange }: EditorPaneProps) {
  return (
    <textarea
      className={styles.textarea}
      aria-label="마크다운 입력"
      placeholder="마크다운으로 메모를 작성하세요…"
      value={content}
      onChange={(e) => onChange(e.target.value)}
      spellCheck={false}
    />
  );
}
