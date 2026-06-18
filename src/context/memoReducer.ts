import type { Memo } from '../types/memo';
import type { Category } from '../types/category';

export interface MemoState {
  memos: Memo[];
  categories: Category[];
}

export type MemoAction =
  | { type: 'LOAD_STATE'; payload: MemoState }
  | { type: 'ADD_MEMO'; payload: Memo }
  | { type: 'UPDATE_MEMO'; payload: Memo }
  | { type: 'DELETE_MEMO'; payload: { id: string } }
  | { type: 'ADD_CATEGORY'; payload: Category }
  | { type: 'UPDATE_CATEGORY'; payload: Category }
  | { type: 'DELETE_CATEGORY'; payload: { id: string } };

export const initialState: MemoState = { memos: [], categories: [] };

export function memoReducer(state: MemoState, action: MemoAction): MemoState {
  switch (action.type) {
    case 'LOAD_STATE':
      return action.payload;

    case 'ADD_MEMO':
      return { ...state, memos: [action.payload, ...state.memos] };

    case 'UPDATE_MEMO':
      return {
        ...state,
        memos: state.memos.map((m) => (m.id === action.payload.id ? action.payload : m)),
      };

    case 'DELETE_MEMO':
      return {
        ...state,
        memos: state.memos.filter((m) => m.id !== action.payload.id),
      };

    case 'ADD_CATEGORY':
      return { ...state, categories: [...state.categories, action.payload] };

    case 'UPDATE_CATEGORY':
      return {
        ...state,
        categories: state.categories.map((c) => (c.id === action.payload.id ? action.payload : c)),
      };

    case 'DELETE_CATEGORY': {
      // 카테고리 삭제 시 해당 메모의 categoryId를 null로 정리한다.
      const { id } = action.payload;
      return {
        categories: state.categories.filter((c) => c.id !== id),
        memos: state.memos.map((m) => (m.categoryId === id ? { ...m, categoryId: null } : m)),
      };
    }

    default:
      return state;
  }
}
