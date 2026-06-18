import type { Memo } from '../types/memo';
import type { Category } from '../types/category';

// 더미 데이터의 안정적인 ID (테스트/디버깅 시 식별 용이)
const IDEA_CATEGORY_ID = 'seed-category-idea';
const READING_CATEGORY_ID = 'seed-category-reading';

const SEED_CATEGORIES: Category[] = [
  { id: IDEA_CATEGORY_ID, name: '아이디어', color: '#8b5cf6' },
  { id: READING_CATEGORY_ID, name: '독서', color: '#3aa657' },
];

const SEED_MEMOS: Memo[] = [
  {
    id: 'seed-memo-welcome',
    title: '환영합니다 👋',
    content: `# DailyMemo에 오신 것을 환영합니다

이 앱은 **마크다운**으로 메모를 작성하고 브라우저에 저장합니다.

- 왼쪽 아래 \`+\` 버튼으로 메모를 만들고
- 카테고리로 분류하고
- 검색으로 빠르게 찾을 수 있어요

> 이 메모들은 처음 실행 시 제공되는 예시이며, 자유롭게 수정·삭제할 수 있습니다.`,
    categoryId: null,
    createdAt: '2026-06-16T09:00:00.000Z',
    updatedAt: '2026-06-16T09:00:00.000Z',
  },
  {
    id: 'seed-memo-markdown',
    title: '마크다운 사용법',
    content: `# 마크다운 빠른 참고

## 강조
**굵게**, *기울임*, \`인라인 코드\`

## 목록
1. 순서 있는 목록
2. 두 번째 항목

- [ ] 할 일
- [x] 완료한 일

## 표
| 기능 | 단축 |
| --- | --- |
| 굵게 | \`**text**\` |
| 코드 | \`\` \`code\` \`\` |`,
    categoryId: IDEA_CATEGORY_ID,
    createdAt: '2026-06-17T10:30:00.000Z',
    updatedAt: '2026-06-17T10:30:00.000Z',
  },
  {
    id: 'seed-memo-reading',
    title: '이번 주 읽을 책',
    content: `# 읽을 책 목록

- 클린 코드
- 리팩터링 2판
- 함수형 프로그래밍 입문

각 책을 읽고 나면 메모를 추가해보세요.`,
    categoryId: READING_CATEGORY_ID,
    createdAt: '2026-06-18T08:15:00.000Z',
    updatedAt: '2026-06-18T08:15:00.000Z',
  },
];

/** 최초 실행 시 채울 더미 데이터를 새 객체로 반환한다(불변성 보장). */
export function createSeedData(): { memos: Memo[]; categories: Category[] } {
  return {
    categories: SEED_CATEGORIES.map((category) => ({ ...category })),
    memos: SEED_MEMOS.map((memo) => ({ ...memo })),
  };
}
