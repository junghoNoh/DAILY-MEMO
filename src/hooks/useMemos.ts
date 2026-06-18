import { useCallback } from 'react';
import { useMemoContext } from './useMemoContext';
import { createId } from '../lib/id';
import type { Memo } from '../types/memo';

export function useMemos() {
  const { state, dispatch } = useMemoContext();

  /** 메모를 생성하고 새 메모를 반환한다. 초기값을 넘기면 그 값으로 생성한다. */
  const createMemo = useCallback(
    (init?: Partial<Pick<Memo, 'title' | 'content' | 'categoryId'>>): Memo => {
      const now = new Date().toISOString();
      const memo: Memo = {
        id: createId(),
        title: init?.title ?? '',
        content: init?.content ?? '',
        categoryId: init?.categoryId ?? null,
        createdAt: now,
        updatedAt: now,
      };
      dispatch({ type: 'ADD_MEMO', payload: memo });
      return memo;
    },
    [dispatch],
  );

  /** 메모 내용을 수정한다. updatedAt을 갱신한다. */
  const editMemo = useCallback(
    (id: string, patch: Partial<Pick<Memo, 'title' | 'content' | 'categoryId'>>) => {
      const existing = state.memos.find((m) => m.id === id);
      if (!existing) return;
      dispatch({
        type: 'UPDATE_MEMO',
        payload: { ...existing, ...patch, updatedAt: new Date().toISOString() },
      });
    },
    [state.memos, dispatch],
  );

  const removeMemo = useCallback(
    (id: string) => {
      dispatch({ type: 'DELETE_MEMO', payload: { id } });
    },
    [dispatch],
  );

  const getMemo = useCallback(
    (id: string): Memo | undefined => state.memos.find((m) => m.id === id),
    [state.memos],
  );

  return { memos: state.memos, createMemo, editMemo, removeMemo, getMemo };
}
