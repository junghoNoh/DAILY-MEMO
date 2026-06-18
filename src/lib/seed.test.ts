import { describe, it, expect } from 'vitest';
import { createSeedData } from './seed';

describe('createSeedData', () => {
  it('더미 메모 3개와 카테고리 2개를 반환한다', () => {
    const { memos, categories } = createSeedData();
    expect(memos).toHaveLength(3);
    expect(categories).toHaveLength(2);
  });

  it('호출할 때마다 새 객체를 반환한다(불변성)', () => {
    const a = createSeedData();
    const b = createSeedData();
    expect(a.memos).not.toBe(b.memos);
    expect(a.memos[0]).not.toBe(b.memos[0]);
  });

  it('각 메모의 categoryId는 존재하는 카테고리이거나 null이다', () => {
    const { memos, categories } = createSeedData();
    const ids = new Set(categories.map((c) => c.id));
    for (const memo of memos) {
      if (memo.categoryId !== null) {
        expect(ids.has(memo.categoryId)).toBe(true);
      }
    }
  });
});
