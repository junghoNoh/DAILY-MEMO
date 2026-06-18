import styles from './EmptyState.module.css';

export default function EmptyState() {
  return (
    <div className={styles.empty}>
      <p className={styles.title}>메모를 선택하거나 새 메모를 작성하세요</p>
      <p className={styles.hint}>왼쪽 아래 “+” 버튼으로 새 메모를 시작할 수 있어요.</p>
    </div>
  );
}
