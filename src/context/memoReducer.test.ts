import { describe, it, expect } from 'vitest';
import { memoReducer, initialState, type MemoState } from './memoReducer';
import type { Memo } from '../types/memo';

function makeMemo(overrides: Partial<Memo> = {}): Memo {
  return {
    id: 'm1',
    title: '제목',
    content: '본문',
    categoryId: null,
    createdAt: '2026-06-18T00:00:00.000Z',
    updatedAt: '2026-06-18T00:00:00.000Z',
    ...overrides,
  };
}

describe('memoReducer', () => {
  it('LOAD_STATE는 상태를 통째로 교체한다', () => {
    const payload: MemoState = { memos: [makeMemo()], categories: [{ id: 'c', name: '업무' }] };
    expect(memoReducer(initialState, { type: 'LOAD_STATE', payload })).toEqual(payload);
  });

  it('ADD_MEMO는 메모를 맨 앞에 추가한다', () => {
    const a = makeMemo({ id: 'a' });
    const b = makeMemo({ id: 'b' });
    const s1 = memoReducer(initialState, { type: 'ADD_MEMO', payload: a });
    const s2 = memoReducer(s1, { type: 'ADD_MEMO', payload: b });
    expect(s2.memos.map((m) => m.id)).toEqual(['b', 'a']);
  });

  it('UPDATE_MEMO는 일치하는 메모를 교체한다', () => {
    const start: MemoState = { memos: [makeMemo({ id: 'a', title: '옛' })], categories: [] };
    const updated = makeMemo({ id: 'a', title: '새' });
    const next = memoReducer(start, { type: 'UPDATE_MEMO', payload: updated });
    expect(next.memos[0].title).toBe('새');
  });

  it('DELETE_MEMO는 메모를 제거한다', () => {
    const start: MemoState = { memos: [makeMemo({ id: 'a' })], categories: [] };
    const next = memoReducer(start, { type: 'DELETE_MEMO', payload: { id: 'a' } });
    expect(next.memos).toEqual([]);
  });

  it('ADD_CATEGORY는 카테고리를 추가한다', () => {
    const next = memoReducer(initialState, {
      type: 'ADD_CATEGORY',
      payload: { id: 'c1', name: '업무' },
    });
    expect(next.categories).toEqual([{ id: 'c1', name: '업무' }]);
  });

  it('UPDATE_CATEGORY는 카테고리(색상 등)를 교체한다', () => {
    const start: MemoState = {
      memos: [],
      categories: [{ id: 'c1', name: '업무' }],
    };
    const next = memoReducer(start, {
      type: 'UPDATE_CATEGORY',
      payload: { id: 'c1', name: '업무', color: '#3b6fd4' },
    });
    expect(next.categories[0].color).toBe('#3b6fd4');
  });

  it('DELETE_CATEGORY는 카테고리를 제거하고 메모의 categoryId를 정리한다', () => {
    const start: MemoState = {
      memos: [makeMemo({ id: 'a', categoryId: 'c1' }), makeMemo({ id: 'b', categoryId: 'c2' })],
      categories: [
        { id: 'c1', name: '업무' },
        { id: 'c2', name: '일상' },
      ],
    };
    const next = memoReducer(start, { type: 'DELETE_CATEGORY', payload: { id: 'c1' } });
    expect(next.categories.map((c) => c.id)).toEqual(['c2']);
    expect(next.memos.find((m) => m.id === 'a')?.categoryId).toBeNull();
    expect(next.memos.find((m) => m.id === 'b')?.categoryId).toBe('c2');
  });
});
