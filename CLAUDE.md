# DailyMemo

매일의 메모를 기록하는 웹 앱. 백엔드 없이 브라우저 로컬 스토리지에 데이터를 저장한다.

## 기술 스택

| 항목          | 선택                                  | 버전              |
| ------------- | ------------------------------------- | ----------------- |
| 언어          | TypeScript                            | 5.x (strict 모드) |
| UI 라이브러리 | React                                 | 18.x              |
| 빌드 도구     | Vite                                  | 5.x               |
| 스타일        | CSS Modules                           | -                 |
| 테스트        | Vitest + React Testing Library        | -                 |
| 린트/포맷     | ESLint + Prettier                     | -                 |
| 데이터 저장   | 브라우저 `localStorage` (백엔드 없음) | -                 |

- 외부 상태 관리 라이브러리는 사용하지 않는다. React 내장 훅(`useState`, `useReducer`, `useContext`)으로 충분하다.
- 서버/API 호출 코드를 추가하지 않는다. 모든 영속성은 `localStorage` 래퍼를 통한다.

## 코드 컨벤션

### 언어

- **UI 텍스트는 모두 한국어**로 작성한다.
- 코드(변수, 함수, 주석)는 영어로 작성한다. 단, 사용자에게 보이는 문자열만 한국어.

### 네이밍

- 컴포넌트: `PascalCase` (예: `MemoList`, `MemoEditor`)
- 컴포넌트 파일명: 컴포넌트와 동일한 `PascalCase` (예: `MemoList.tsx`)
- 함수/변수: `camelCase` (예: `getMemos`, `selectedDate`)
- 커스텀 훅: `use` 접두사 + `camelCase` (예: `useMemos`, `useLocalStorage`)
- 타입/인터페이스: `PascalCase` (예: `Memo`, `MemoFilter`). 접두사 `I`는 붙이지 않는다.
- 상수: `UPPER_SNAKE_CASE` (예: `STORAGE_KEY`)
- 이벤트 핸들러: `handle` 접두사 (예: `handleSave`, `handleDelete`)

### 파일 구조

```
src/
  components/      # 재사용 가능한 UI 컴포넌트 (컴포넌트당 폴더 또는 파일)
  hooks/          # 커스텀 훅
  lib/            # localStorage 래퍼 등 순수 유틸리티
  types/          # 공유 타입 정의
  pages/          # 화면 단위 컴포넌트
  App.tsx
  main.tsx
```

- 한 파일에는 하나의 주요 컴포넌트만 둔다.
- 컴포넌트와 그 스타일/테스트는 같은 위치에 둔다 (예: `MemoList.tsx`, `MemoList.module.css`, `MemoList.test.tsx`).
- 함수형 컴포넌트만 사용한다. 클래스 컴포넌트 금지.
- props 타입은 `XxxProps` 형태로 컴포넌트 바로 위에 정의한다.

## 커밋 메시지 규칙

[Conventional Commits](https://www.conventionalcommits.org)를 따른다.

```
<type>: <한국어 요약>

<선택: 본문>
```

- **type**: `feat`(기능), `fix`(버그), `refactor`(리팩터링), `style`(포맷), `test`(테스트), `docs`(문서), `chore`(설정/빌드)
- 요약은 한국어, 50자 이내, 명령형 또는 완료형으로 간결하게.
- 예시:
  - `feat: 메모 작성 화면 추가`
  - `fix: 빈 메모 저장 시 발생하는 오류 수정`
  - `refactor: localStorage 래퍼 분리`

## 테스트 규칙

- 테스트 러너는 **Vitest**, 컴포넌트 테스트는 **React Testing Library**를 사용한다.
- 테스트 파일은 대상과 같은 폴더에 `*.test.ts` / `*.test.tsx`로 둔다.
- 다음은 반드시 테스트한다:
  - `lib/`의 순수 함수 (특히 localStorage 직렬화/역직렬화)
  - 커스텀 훅의 동작
  - 사용자 상호작용이 있는 컴포넌트 (작성/저장/삭제 흐름)
- 컴포넌트 테스트는 구현 세부사항이 아니라 **사용자 관점의 동작**을 검증한다. 역할(role)·라벨 기반 쿼리를 우선 사용하고 테스트 ID는 최후 수단으로만 쓴다.
- 기능을 추가하거나 버그를 수정하면 해당 테스트도 함께 추가/수정한다.
- 커밋 전 `npm run test`와 `npm run lint`가 통과해야 한다.
