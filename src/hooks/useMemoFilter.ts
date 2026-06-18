import { useMemo } from 'react';
import type { Memo } from '../types/memo';
import type { MemoFilter } from '../types/filter';

/** 검색어(제목+본문)와 카테고리로 메모를 필터링한다. 순수 로직. */
export function filterMemos(memos: Memo[], filter: MemoFilter): Memo[] {
  const query = filter.query.trim().toLowerCase();
  return memos.filter((memo) => {
    if (filter.categoryId !== null && memo.categoryId !== filter.categoryId) {
      return false;
    }
    if (query) {
      const haystack = (memo.title + ' ' + memo.content).toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export function useMemoFilter(memos: Memo[], filter: MemoFilter): Memo[] {
  return useMemo(() => filterMemos(memos, filter), [memos, filter]);
}
