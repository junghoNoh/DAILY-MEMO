import { useState } from 'react';
import { useCategories } from '../../hooks/useCategories';
import CategoryManager from './CategoryManager';
import { DEFAULT_CATEGORY_COLOR } from '../../lib/categoryColors';
import styles from './CategoryFilter.module.css';

interface CategoryFilterProps {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}

export default function CategoryFilter({ selectedId, onSelect }: CategoryFilterProps) {
  const { categories } = useCategories();
  const [managing, setManaging] = useState(false);

  return (
    <div className={styles.wrap}>
      <div className={styles.head}>
        <span className={styles.label}>카테고리</span>
        <button
          type="button"
          className={styles.manageToggle}
          aria-pressed={managing}
          onClick={() => setManaging((v) => !v)}
        >
          {managing ? '완료' : '관리'}
        </button>
      </div>

      <div className={styles.chips} role="group" aria-label="카테고리 필터">
        <button
          type="button"
          className={selectedId === null ? `${styles.chip} ${styles.active}` : styles.chip}
          aria-pressed={selectedId === null}
          onClick={() => onSelect(null)}
        >
          전체
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={selectedId === category.id ? `${styles.chip} ${styles.active}` : styles.chip}
            aria-pressed={selectedId === category.id}
            onClick={() => onSelect(category.id)}
          >
            <span
              className={styles.dot}
              style={{ backgroundColor: category.color ?? DEFAULT_CATEGORY_COLOR }}
              aria-hidden="true"
            />
            {category.name}
          </button>
        ))}
      </div>

      {managing && (
        <CategoryManager selectedId={selectedId} onSelectionCleared={() => onSelect(null)} />
      )}
    </div>
  );
}
