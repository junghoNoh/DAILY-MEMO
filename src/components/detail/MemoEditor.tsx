import { useState } from 'react';
import MemoToolbar from './MemoToolbar';
import MarkdownEditor from './MarkdownEditor';
import ConfirmDialog from '../common/ConfirmDialog';
import styles from './MemoEditor.module.css';

export interface MemoFormValues {
  title: string;
  content: string;
  categoryId: string | null;
}

interface MemoEditorProps {
  mode: 'create' | 'edit';
  initialValues: MemoFormValues;
  onSave: (values: MemoFormValues) => void;
  onCancel: () => void;
  /** 편집 모드에서만 전달된다. */
  onDelete?: () => void;
}

export default function MemoEditor({
  mode,
  initialValues,
  onSave,
  onCancel,
  onDelete,
}: MemoEditorProps) {
  const [title, setTitle] = useState(initialValues.title);
  const [content, setContent] = useState(initialValues.content);
  const [categoryId, setCategoryId] = useState<string | null>(initialValues.categoryId);
  // 저장 기준점. 저장하면 갱신되어 isDirty가 초기화된다.
  const [baseline, setBaseline] = useState<MemoFormValues>(initialValues);
  const [confirming, setConfirming] = useState(false);

  const isDirty =
    title !== baseline.title || content !== baseline.content || categoryId !== baseline.categoryId;

  const handleSave = () => {
    const values: MemoFormValues = { title, content, categoryId };
    onSave(values);
    setBaseline(values);
  };

  return (
    <div className={styles.editor}>
      <MemoToolbar
        title={title}
        categoryId={categoryId}
        isDirty={isDirty}
        showDelete={mode === 'edit' && Boolean(onDelete)}
        onTitleChange={setTitle}
        onCategoryChange={setCategoryId}
        onSave={handleSave}
        onCancel={onCancel}
        onDelete={() => setConfirming(true)}
      />
      <MarkdownEditor content={content} onChange={setContent} />
      {confirming && (
        <ConfirmDialog
          message="이 메모를 삭제할까요? 되돌릴 수 없습니다."
          onConfirm={() => {
            setConfirming(false);
            onDelete?.();
          }}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  );
}
