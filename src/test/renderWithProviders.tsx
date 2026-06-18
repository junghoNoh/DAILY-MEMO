import type { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MemoProvider } from '../context/MemoContext';

/** 라우터 + MemoProvider로 감싸 렌더링하는 테스트 헬퍼. */
export function renderWithProviders(ui: ReactElement, initialPath = '/') {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <MemoProvider>{ui}</MemoProvider>
    </MemoryRouter>,
  );
}
