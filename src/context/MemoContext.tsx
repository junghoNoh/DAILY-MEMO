import { createContext, useEffect, useReducer, useState, type ReactNode } from 'react';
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
  // 초기 로드(hydration)가 끝나기 전에는 persist를 막아, 빈 초기 상태가
  // 저장소를 덮어쓰지 않도록 한다.
  const [hydrated, setHydrated] = useState(false);

  // 최초 1회 로드. 첫 실행이면 더미 데이터를 시딩한다(저장은 persist가 담당).
  useEffect(() => {
    if (isInitialized()) {
      dispatch({
        type: 'LOAD_STATE',
        payload: { memos: loadMemos(), categories: loadCategories() },
      });
    } else {
      dispatch({ type: 'LOAD_STATE', payload: createSeedData() });
    }
    setHydrated(true);
  }, []);

  // 변경 시 localStorage에 동기화 (hydration 이후에만)
  useEffect(() => {
    if (!hydrated) return;
    saveMemos(state.memos);
  }, [hydrated, state.memos]);

  useEffect(() => {
    if (!hydrated) return;
    saveCategories(state.categories);
  }, [hydrated, state.categories]);

  return <MemoContext.Provider value={{ state, dispatch }}>{children}</MemoContext.Provider>;
}
