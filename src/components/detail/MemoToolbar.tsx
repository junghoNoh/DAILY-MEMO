import { useCategories } from '../../hooks/useCategories';
import styles from './MemoToolbar.module.css';

interface MemoToolbarProps {
  title: string;
  categoryId: string | null;
  isDirty: boolean;
  /** 삭제 버튼 표시 여부 (편집 모드일 때만) */
  showDelete: boolean;
  onTitleChange: (value: string) => void;
  onCategoryChange: (value: string | null) => void;
  onSave: () => void;
  onCancel: () => void;
  onDelete: () => void;
}

export default function MemoToolbar({
  title,
  categoryId,
  isDirty,
  showDelete,
  onTitleChange,
  onCategoryChange,
  onSave,
  onCancel,
  onDelete,
}: MemoToolbarProps) {
  const { categories } = useCategories();

  return (
    <div className={styles.toolbar}>
      <input
        type="text"
        className={styles.titleInput}
        placeholder="제목"
        aria-label="제목"
        value={title}
        onChange={(e) => onTitleChange(e.target.value)}
      />
      <select
        className={styles.category}
        aria-label="카테고리"
        value={categoryId ?? ''}
        onChange={(e) => onCategoryChange(e.target.value || null)}
      >
        <option value="">카테고리 없음</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>
      {showDelete && (
        <button type="button" className={styles.delete} onClick={onDelete}>
          삭제
        </button>
      )}
      <button type="button" className={styles.cancel} onClick={onCancel}>
        취소
      </button>
      <button type="button" className={styles.save} onClick={onSave} disabled={!isDirty}>
        저장
      </button>
    </div>
  );
}
