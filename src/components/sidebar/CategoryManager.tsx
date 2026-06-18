import { useState, type FormEvent } from 'react';
import { useCategories } from '../../hooks/useCategories';
import { CATEGORY_COLORS, DEFAULT_CATEGORY_COLOR } from '../../lib/categoryColors';
import styles from './CategoryManager.module.css';

interface CategoryManagerProps {
  /** 현재 선택된 카테고리 (삭제 시 필터 초기화 판단용) */
  selectedId: string | null;
  onSelectionCleared: () => void;
}

/** 색상 선택 스와치 묶음. */
function ColorSwatches({
  selected,
  onSelect,
}: {
  selected: string | undefined;
  onSelect: (color: string) => void;
}) {
  return (
    <div className={styles.swatches} role="group" aria-label="색상 선택">
      {CATEGORY_COLORS.map((color) => (
        <button
          key={color.value}
          type="button"
          className={
            selected === color.value ? `${styles.swatch} ${styles.swatchActive}` : styles.swatch
          }
          style={{ backgroundColor: color.value }}
          aria-label={`색상 ${color.label}`}
          aria-pressed={selected === color.value}
          onClick={() => onSelect(color.value)}
        />
      ))}
    </div>
  );
}

export default function CategoryManager({ selectedId, onSelectionCleared }: CategoryManagerProps) {
  const { categories, addCategory, updateCategory, removeCategory } = useCategories();
  const [name, setName] = useState('');
  const [newColor, setNewColor] = useState<string>(CATEGORY_COLORS[0].value);
  const [editingColorId, setEditingColorId] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const created = addCategory(name, newColor);
    if (created) {
      setName('');
      setNewColor(CATEGORY_COLORS[0].value);
    }
  };

  const handleRemove = (id: string) => {
    removeCategory(id);
    if (selectedId === id) onSelectionCleared();
    if (editingColorId === id) setEditingColorId(null);
  };

  return (
    <div className={styles.manager}>
      <form className={styles.addForm} onSubmit={handleSubmit}>
        <input
          type="text"
          className={styles.input}
          placeholder="새 카테고리 이름"
          aria-label="새 카테고리 이름"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit" className={styles.addButton} disabled={!name.trim()}>
          추가
        </button>
      </form>
      <ColorSwatches selected={newColor} onSelect={setNewColor} />

      {categories.length > 0 && (
        <ul className={styles.list}>
          {categories.map((category) => (
            <li key={category.id} className={styles.item}>
              <div className={styles.itemRow}>
                <button
                  type="button"
                  className={styles.dotButton}
                  style={{ backgroundColor: category.color ?? DEFAULT_CATEGORY_COLOR }}
                  aria-label={`${category.name} 색상 변경`}
                  onClick={() =>
                    setEditingColorId((id) => (id === category.id ? null : category.id))
                  }
                />
                <span className={styles.itemName}>{category.name}</span>
                <button
                  type="button"
                  className={styles.removeButton}
                  aria-label={`${category.name} 카테고리 삭제`}
                  onClick={() => handleRemove(category.id)}
                >
                  삭제
                </button>
              </div>
              {editingColorId === category.id && (
                <ColorSwatches
                  selected={category.color}
                  onSelect={(color) => {
                    updateCategory(category.id, { color });
                    setEditingColorId(null);
                  }}
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
