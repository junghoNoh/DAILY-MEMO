import { useContext } from 'react';
import { MemoContext, type MemoContextValue } from '../context/MemoContext';

export function useMemoContext(): MemoContextValue {
  const ctx = useContext(MemoContext);
  if (!ctx) {
    throw new Error('useMemoContext는 MemoProvider 안에서만 사용할 수 있습니다.');
  }
  return ctx;
}
