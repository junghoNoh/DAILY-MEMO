import { NavLink } from 'react-router-dom';
import { useCategories } from '../../hooks/useCategories';
import { formatShortDate, contentPreview } from '../../lib/format';
import { DEFAULT_CATEGORY_COLOR } from '../../lib/categoryColors';
import type { Memo } from '../../types/memo';
import styles from './MemoListItem.module.css';

interface MemoListItemProps {
  memo: Memo;
}

export default function MemoListItem({ memo }: MemoListItemProps) {
  const { getCategory } = useCategories();
  const category = getCategory(memo.categoryId);
  const preview = contentPreview(memo.content);

  return (
    <li>
      <NavLink
        to={`/memo/${memo.id}`}
        className={({ isActive }) => (isActive ? `${styles.item} ${styles.active}` : styles.item)}
      >
        <div className={styles.titleRow}>
          <span className={styles.title}>{memo.title.trim() || '제목 없음'}</span>
          <span className={styles.date}>{formatShortDate(memo.updatedAt)}</span>
        </div>
        {preview && <p className={styles.preview}>{preview}</p>}
        {category && (
          <span className={styles.category}>
            <span
              className={styles.categoryDot}
              style={{ backgroundColor: category.color ?? DEFAULT_CATEGORY_COLOR }}
              aria-hidden="true"
            />
            {category.name}
          </span>
        )}
      </NavLink>
    </li>
  );
}
