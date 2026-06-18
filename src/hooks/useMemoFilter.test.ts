import { describe, it, expect } from 'vitest';
import { filterMemos } from './useMemoFilter';
import type { Memo } from '../types/memo';

function makeMemo(overrides: Partial<Memo> = {}): Memo {
  return {
    id: Math.random().toString(),
    title: '',
    content: '',
    categoryId: null,
    createdAt: '2026-06-18T00:00:00.000Z',
    updatedAt: '2026-06-18T00:00:00.000Z',
    ...overrides,
  };
}

const memos: Memo[] = [
  makeMemo({ id: 'a', title: '회의록', content: '프로젝트 일정', categoryId: 'work' }),
  makeMemo({ id: 'b', title: '장보기', content: '우유, 빵', categoryId: 'life' }),
  makeMemo({ id: 'c', title: '아이디어', content: '회의 후 떠오른 생각', categoryId: 'work' }),
];

describe('filterMemos', () => {
  it('빈 필터는 모든 메모를 반환한다', () => {
    expect(filterMemos(memos, { query: '', categoryId: null })).toHaveLength(3);
  });

  it('제목으로 검색한다', () => {
    const result = filterMemos(memos, { query: '장보기', categoryId: null });
    expect(result.map((m) => m.id)).toEqual(['b']);
  });

  it('본문으로 검색한다', () => {
    const result = filterMemos(memos, { query: '우유', categoryId: null });
    expect(result.map((m) => m.id)).toEqual(['b']);
  });

  it('검색은 대소문자를 구분하지 않는다', () => {
    const data = [makeMemo({ id: 'x', title: 'Hello World' })];
    expect(filterMemos(data, { query: 'hello', categoryId: null })).toHaveLength(1);
  });

  it('카테고리로 필터링한다', () => {
    const result = filterMemos(memos, { query: '', categoryId: 'work' });
    expect(result.map((m) => m.id)).toEqual(['a', 'c']);
  });

  it('검색어와 카테고리를 함께 적용한다', () => {
    const result = filterMemos(memos, { query: '회의', categoryId: 'work' });
    expect(result.map((m) => m.id)).toEqual(['a', 'c']);
  });

  it('공백뿐인 검색어는 필터로 작동하지 않는다', () => {
    expect(filterMemos(memos, { query: '   ', categoryId: null })).toHaveLength(3);
  });

  it('검색어 앞뒤 공백은 무시한다', () => {
    const result = filterMemos(memos, { query: '  장보기  ', categoryId: null });
    expect(result.map((m) => m.id)).toEqual(['b']);
  });

  it('존재하지 않는 카테고리로 필터링하면 빈 결과', () => {
    expect(filterMemos(memos, { query: '', categoryId: 'nonexistent' })).toEqual([]);
  });

  it('일치하는 메모가 없으면 빈 배열을 반환한다', () => {
    expect(filterMemos(memos, { query: '없는단어xyz', categoryId: null })).toEqual([]);
  });
});
