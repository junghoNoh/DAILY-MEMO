import { useNavigate } from 'react-router-dom';
import MemoEditor, { type MemoFormValues } from '../components/detail/MemoEditor';
import { useMemos } from '../hooks/useMemos';

export default function MemoCreatePage() {
  const navigate = useNavigate();
  const { createMemo } = useMemos();

  const handleSave = (values: MemoFormValues) => {
    const memo = createMemo(values);
    navigate(`/memo/${memo.id}`, { replace: true });
  };

  return (
    <MemoEditor
      mode="create"
      initialValues={{ title: '', content: '', categoryId: null }}
      onSave={handleSave}
      onCancel={() => navigate('/')}
    />
  );
}
