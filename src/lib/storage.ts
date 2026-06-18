import type { Memo } from '../types/memo';
import type { Category } from '../types/category';

export const STORAGE_KEYS = {
  memos: 'dailymemo:memos',
  categories: 'dailymemo:categories',
  schemaVersion: 'dailymemo:schemaVersion',
} as const;

export const SCHEMA_VERSION = 1;

/** localStorage에서 JSON 배열을 안전하게 읽는다. 손상/부재 시 빈 배열. */
function readArray<T>(key: string, validate: (value: unknown) => value is T): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(validate);
  } catch {
    return [];
  }
}

function isMemo(value: unknown): value is Memo {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === 'string' &&
    typeof v.title === 'string' &&
    typeof v.content === 'string' &&
    (typeof v.categoryId === 'string' || v.categoryId === null) &&
    typeof v.createdAt === 'string' &&
    typeof v.updatedAt === 'string'
  );
}

function isCategory(value: unknown): value is Category {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.id === 'string' && typeof v.name === 'string';
}

/**
 * 앱이 한 번이라도 저장된 적 있는지 여부.
 * 더미 데이터 시딩은 최초 실행(false)일 때만 수행해 사용자가 지운 데이터가
 * 다시 살아나지 않도록 한다.
 */
export function isInitialized(): boolean {
  return localStorage.getItem(STORAGE_KEYS.schemaVersion) !== null;
}

export function loadMemos(): Memo[] {
  return readArray(STORAGE_KEYS.memos, isMemo);
}

export function saveMemos(memos: Memo[]): void {
  localStorage.setItem(STORAGE_KEYS.memos, JSON.stringify(memos));
  localStorage.setItem(STORAGE_KEYS.schemaVersion, String(SCHEMA_VERSION));
}

export function loadCategories(): Category[] {
  return readArray(STORAGE_KEYS.categories, isCategory);
}

export function saveCategories(categories: Category[]): void {
  localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(categories));
}
