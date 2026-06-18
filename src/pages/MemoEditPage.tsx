import { useParams, useNavigate } from 'react-router-dom';
import MemoEditor, { type MemoFormValues } from '../components/detail/MemoEditor';
import { useMemos } from '../hooks/useMemos';
import styles from './MemoEditPage.module.css';

export default function MemoEditPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { getMemo, editMemo, removeMemo } = useMemos();
  const memo = getMemo(id);

  if (!memo) {
    return (
      <div className={styles.notFound}>
        <p>메모를 찾을 수 없습니다.</p>
      </div>
    );
  }

  const handleSave = (values: MemoFormValues) => {
    editMemo(memo.id, values);
  };

  const handleDelete = () => {
    removeMemo(memo.id);
    navigate('/');
  };

  return (
    <MemoEditor
      // 다른 메모로 전환되면 폼 상태를 새로 초기화한다.
      key={memo.id}
      mode="edit"
      initialValues={{ title: memo.title, content: memo.content, categoryId: memo.categoryId }}
      onSave={handleSave}
      onCancel={() => navigate('/')}
      onDelete={handleDelete}
    />
  );
}
