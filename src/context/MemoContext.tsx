import { createContext, useEffect, useReducer, type ReactNode } from 'react';
import { memoReducer, initialState, type MemoState, type MemoAction } from './memoReducer';
import {
  loadMemos,
  saveMemos,
  loadCategories,
  saveCategories,
  isInitialized,
} from '../lib/storage';
import { createSeedData } from '../lib/seed';

export interface MemoContextValue {
  state: MemoState;
  dispatch: React.Dispatch<MemoAction>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const MemoContext = createContext<MemoContextValue | undefined>(undefined);

export function MemoProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(memoReducer, initialState);

  // 최초 1회 로드. 첫 실행이면 더미 데이터를 시딩하고 즉시 저장한다.
  useEffect(() => {
    if (isInitialized()) {
      dispatch({
        type: 'LOAD_STATE',
        payload: { memos: loadMemos(), categories: loadCategories() },
      });
    } else {
      const seed = createSeedData();
      dispatch({ type: 'LOAD_STATE', payload: seed });
      saveMemos(seed.memos);
      saveCategories(seed.categories);
    }
  }, []);

  // 변경 시 localStorage에 동기화
  useEffect(() => {
    saveMemos(state.memos);
  }, [state.memos]);

  useEffect(() => {
    saveCategories(state.categories);
  }, [state.categories]);

  return <MemoContext.Provider value={{ state, dispatch }}>{children}</MemoContext.Provider>;
}
