import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';
import MemoList from './MemoList';
import { useMemos } from '../../hooks/useMemos';
import { useMemoFilter } from '../../hooks/useMemoFilter';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  const navigate = useNavigate();
  const { memos } = useMemos();
  const [query, setQuery] = useState('');
  const [categoryId, setCategoryId] = useState<string | null>(null);

  const filtered = useMemoFilter(memos, { query, categoryId });

  const handleNewMemo = () => {
    navigate('/memo/new');
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <h1 className={styles.brand}>DailyMemo</h1>
      </div>
      <SearchBar value={query} onChange={setQuery} />
      <CategoryFilter selectedId={categoryId} onSelect={setCategoryId} />
      <MemoList memos={filtered} totalCount={memos.length} onNewMemo={handleNewMemo} />
      <button
        type="button"
        className={styles.fab}
        aria-label="새 메모 작성"
        title="새 메모 작성"
        onClick={handleNewMemo}
      >
        +
      </button>
    </aside>
  );
}
