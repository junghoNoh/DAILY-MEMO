import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import {
  STORAGE_KEYS,
  isInitialized,
  loadMemos,
  saveMemos,
  loadCategories,
  saveCategories,
} from './storage';
import type { Memo } from '../types/memo';
import type { Category } from '../types/category';

const sampleMemo: Memo = {
  id: '1',
  title: '제목',
  content: '# 본문',
  categoryId: null,
  createdAt: '2026-06-18T00:00:00.000Z',
  updatedAt: '2026-06-18T00:00:00.000Z',
};

const sampleCategory: Category = { id: 'c1', name: '업무' };

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('빈 스토리지에서는 빈 배열을 반환한다', () => {
    expect(loadMemos()).toEqual([]);
    expect(loadCategories()).toEqual([]);
  });

  it('메모를 저장하고 다시 읽는다', () => {
    saveMemos([sampleMemo]);
    expect(loadMemos()).toEqual([sampleMemo]);
  });

  it('카테고리를 저장하고 다시 읽는다', () => {
    saveCategories([sampleCategory]);
    expect(loadCategories()).toEqual([sampleCategory]);
  });

  it('메모 저장 시 스키마 버전을 기록한다', () => {
    saveMemos([sampleMemo]);
    expect(localStorage.getItem(STORAGE_KEYS.schemaVersion)).toBe('1');
  });

  it('손상된 JSON은 빈 배열로 방어한다', () => {
    localStorage.setItem(STORAGE_KEYS.memos, '{not valid json');
    expect(loadMemos()).toEqual([]);
  });

  it('배열이 아닌 값은 빈 배열로 방어한다', () => {
    localStorage.setItem(STORAGE_KEYS.memos, JSON.stringify({ foo: 'bar' }));
    expect(loadMemos()).toEqual([]);
  });

  it('스키마에 맞지 않는 항목은 걸러낸다', () => {
    localStorage.setItem(STORAGE_KEYS.memos, JSON.stringify([sampleMemo, { id: 1, broken: true }]));
    expect(loadMemos()).toEqual([sampleMemo]);
  });

  it('카테고리도 손상된 JSON을 빈 배열로 방어한다', () => {
    localStorage.setItem(STORAGE_KEYS.categories, '{깨진 json');
    expect(loadCategories()).toEqual([]);
  });

  it('카테고리도 스키마에 맞지 않는 항목을 걸러낸다', () => {
    localStorage.setItem(
      STORAGE_KEYS.categories,
      JSON.stringify([sampleCategory, { id: 1 }, { name: '이름만' }]),
    );
    expect(loadCategories()).toEqual([sampleCategory]);
  });

  describe('isInitialized', () => {
    it('저장 이력이 없으면 false', () => {
      expect(isInitialized()).toBe(false);
    });

    it('saveMemos 호출 후에는 true', () => {
      saveMemos([]);
      expect(isInitialized()).toBe(true);
    });
  });

  describe('쓰기 실패 방어', () => {
    afterEach(() => {
      vi.restoreAllMocks();
    });

    it('setItem이 예외를 던져도 saveMemos는 throw하지 않고 false를 반환한다', () => {
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new DOMException('quota', 'QuotaExceededError');
      });
      vi.spyOn(console, 'error').mockImplementation(() => {});
      expect(() => saveMemos([sampleMemo])).not.toThrow();
      expect(saveMemos([sampleMemo])).toBe(false);
    });

    it('setItem이 예외를 던져도 saveCategories는 false를 반환한다', () => {
      vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new DOMException('quota', 'QuotaExceededError');
      });
      vi.spyOn(console, 'error').mockImplementation(() => {});
      expect(saveCategories([sampleCategory])).toBe(false);
    });
  });
});
