import MemoListItem from './MemoListItem';
import type { Memo } from '../../types/memo';
import styles from './MemoList.module.css';

interface MemoListProps {
  /** 검색·카테고리 필터가 적용된 메모 목록 */
  memos: Memo[];
  /** 필터 이전의 전체 메모 개수 (빈 상태 구분용) */
  totalCount: number;
  onNewMemo: () => void;
}

export default function MemoList({ memos, totalCount, onNewMemo }: MemoListProps) {
  if (memos.length === 0) {
    // 메모 자체가 없는 경우와 검색 결과만 없는 경우를 구분한다.
    if (totalCount === 0) {
      return (
        <div className={styles.emptyState}>
          <p className={styles.emptyTitle}>아직 메모가 없습니다</p>
          <p className={styles.emptyHint}>첫 메모를 작성해 보세요.</p>
          <button type="button" className={styles.emptyButton} onClick={onNewMemo}>
            + 새 메모 작성
          </button>
        </div>
      );
    }
    return (
      <div className={styles.emptyState}>
        <p className={styles.emptyTitle}>검색 결과가 없습니다</p>
        <p className={styles.emptyHint}>다른 검색어나 카테고리를 시도해 보세요.</p>
      </div>
    );
  }

  return (
    <ul className={styles.list} aria-label="메모 목록">
      {memos.map((memo) => (
        <MemoListItem key={memo.id} memo={memo} />
      ))}
    </ul>
  );
}
