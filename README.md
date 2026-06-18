# DailyMemo

매일의 메모를 기록하는 React + TypeScript 웹 앱. 백엔드 없이 브라우저 `localStorage`에 저장한다.

## 주요 기능

- 메모 CRUD (생성·조회·수정·삭제)
- 제목 + 본문 검색
- 사용자 정의 카테고리 분류 및 필터링
- 마크다운 분할 뷰 (좌: 입력 / 우: 실시간 미리보기, GFM 지원)

## 요구 사항

- **Node.js 18 이상** (권장: LTS 20.x)

## 시작하기

```bash
npm install      # 의존성 설치
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # 프로덕션 빌드
npm run preview  # 빌드 결과 미리보기
```

## 개발 명령

```bash
npm run test     # 테스트 (Vitest)
npm run lint     # ESLint + Prettier 검사
npm run format   # Prettier 자동 포맷
```

## 구조

```
src/
  components/   # UI 컴포넌트 (layout / sidebar / detail / common)
  context/      # MemoContext + memoReducer (전역 상태)
  hooks/        # useMemos, useCategories, useMemoFilter 등
  lib/          # storage(localStorage), id, format 유틸
  types/        # 공유 타입
```

자세한 아키텍처와 코드 컨벤션은 [CLAUDE.md](CLAUDE.md)를 참고한다.
