import { useCallback } from 'react';
import { useMemoContext } from './useMemoContext';
import { createId } from '../lib/id';
import type { Category } from '../types/category';

export function useCategories() {
  const { state, dispatch } = useMemoContext();

  const addCategory = useCallback(
    (name: string, color?: string): Category | undefined => {
      const trimmed = name.trim();
      if (!trimmed) return undefined;
      const category: Category = { id: createId(), name: trimmed, color };
      dispatch({ type: 'ADD_CATEGORY', payload: category });
      return category;
    },
    [dispatch],
  );

  const updateCategory = useCallback(
    (id: string, patch: Partial<Pick<Category, 'name' | 'color'>>) => {
      const existing = state.categories.find((c) => c.id === id);
      if (!existing) return;
      dispatch({ type: 'UPDATE_CATEGORY', payload: { ...existing, ...patch } });
    },
    [state.categories, dispatch],
  );

  const removeCategory = useCallback(
    (id: string) => {
      dispatch({ type: 'DELETE_CATEGORY', payload: { id } });
    },
    [dispatch],
  );

  const getCategory = useCallback(
    (id: string | null): Category | undefined =>
      id === null ? undefined : state.categories.find((c) => c.id === id),
    [state.categories],
  );

  return { categories: state.categories, addCategory, updateCategory, removeCategory, getCategory };
}
