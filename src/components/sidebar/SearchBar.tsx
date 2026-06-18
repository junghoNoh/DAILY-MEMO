import styles from './SearchBar.module.css';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className={styles.wrap}>
      <input
        type="search"
        className={styles.input}
        placeholder="제목·본문 검색"
        aria-label="메모 검색"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
