import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { MemoProvider } from './context/MemoContext';
import { STORAGE_KEYS, SCHEMA_VERSION } from './lib/storage';
import App from './App';

function renderApp() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <MemoProvider>
        <App />
      </MemoProvider>
    </MemoryRouter>,
  );
}

describe('DailyMemo 통합', () => {
  beforeEach(() => {
    localStorage.clear();
    // 대부분의 통합 테스트는 더미 시딩 없이 빈 상태에서 시작한다.
    // (이미 초기화된 것으로 표시 → 첫 실행 시딩 건너뜀)
    localStorage.setItem(STORAGE_KEYS.schemaVersion, String(SCHEMA_VERSION));
  });

  it('빈 상태에서 안내 문구를 보여준다', () => {
    renderApp();
    expect(screen.getByText('메모를 선택하거나 새 메모를 작성하세요')).toBeInTheDocument();
  });

  it('메모가 없으면 목록에 "아직 메모가 없습니다"를 보여준다', () => {
    renderApp();
    expect(screen.getByText('아직 메모가 없습니다')).toBeInTheDocument();
  });

  it('FAB로 새 메모를 만들면 편집 화면으로 이동한다', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('button', { name: '새 메모 작성' }));
    // 편집 화면의 제목 입력과 마크다운 입력이 나타난다
    expect(screen.getByLabelText('제목')).toBeInTheDocument();
    expect(screen.getByLabelText('마크다운 입력')).toBeInTheDocument();
  });

  it('검색 결과가 없으면 "검색 결과가 없습니다"를 보여준다', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('button', { name: '새 메모 작성' }));
    await user.type(screen.getByLabelText('제목'), '회의록');
    await user.click(screen.getByRole('button', { name: '저장' }));

    await user.type(screen.getByLabelText('메모 검색'), '존재하지않는검색어');
    expect(screen.getByText('검색 결과가 없습니다')).toBeInTheDocument();
  });

  it('첫 실행이면 더미 메모 3개가 시딩된다', async () => {
    localStorage.clear(); // 초기화 표시 제거 → 첫 실행으로 취급
    renderApp();
    const list = await screen.findByRole('list', { name: '메모 목록' });
    expect(within(list).getAllByRole('listitem').length).toBeGreaterThanOrEqual(3);
    expect(within(list).getByText('환영합니다 👋')).toBeInTheDocument();
  });

  it('새 메모를 작성하고 저장하면 목록에 나타난다', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: '새 메모 작성' }));
    await user.type(screen.getByLabelText('제목'), '회의록');
    await user.type(screen.getByLabelText('마크다운 입력'), '# 안건\n- 일정');
    await user.click(screen.getByRole('button', { name: '저장' }));

    // 사이드바 목록에 제목이 보인다
    const list = screen.getByRole('list', { name: '메모 목록' });
    expect(within(list).getByText('회의록')).toBeInTheDocument();
  });

  it('검색으로 메모를 필터링한다', async () => {
    const user = userEvent.setup();
    renderApp();

    // 메모 두 개 작성
    await user.click(screen.getByRole('button', { name: '새 메모 작성' }));
    await user.type(screen.getByLabelText('제목'), '장보기');
    await user.click(screen.getByRole('button', { name: '저장' }));

    await user.click(screen.getByRole('button', { name: '새 메모 작성' }));
    await user.type(screen.getByLabelText('제목'), '회의록');
    await user.click(screen.getByRole('button', { name: '저장' }));

    await user.type(screen.getByLabelText('메모 검색'), '장보기');

    const list = screen.getByRole('list', { name: '메모 목록' });
    expect(within(list).getByText('장보기')).toBeInTheDocument();
    expect(within(list).queryByText('회의록')).not.toBeInTheDocument();
  });

  it('카테고리를 만들어 메모에 지정하고 필터링한다', async () => {
    const user = userEvent.setup();
    renderApp();

    // 카테고리 생성
    await user.click(screen.getByRole('button', { name: '관리' }));
    await user.type(screen.getByLabelText('새 카테고리 이름'), '업무');
    await user.click(screen.getByRole('button', { name: '추가' }));
    await user.click(screen.getByRole('button', { name: '완료' }));

    // 메모 작성 후 카테고리 지정
    await user.click(screen.getByRole('button', { name: '새 메모 작성' }));
    await user.type(screen.getByLabelText('제목'), '업무메모');
    await user.selectOptions(screen.getByLabelText('카테고리'), '업무');
    await user.click(screen.getByRole('button', { name: '저장' }));

    // '업무' 카테고리 칩으로 필터
    const filterGroup = screen.getByRole('group', { name: '카테고리 필터' });
    await user.click(within(filterGroup).getByRole('button', { name: '업무' }));

    const list = screen.getByRole('list', { name: '메모 목록' });
    expect(within(list).getByText('업무메모')).toBeInTheDocument();
  });

  it('카테고리에 색상을 지정해 추가하면 필터 칩에 색상이 표시된다', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: '관리' }));
    await user.type(screen.getByLabelText('새 카테고리 이름'), '프로젝트');
    await user.click(screen.getByRole('button', { name: '색상 파랑' }));
    await user.click(screen.getByRole('button', { name: '추가' }));
    await user.click(screen.getByRole('button', { name: '완료' }));

    const filterGroup = screen.getByRole('group', { name: '카테고리 필터' });
    const chip = within(filterGroup).getByRole('button', { name: '프로젝트' });
    const dot = chip.querySelector('span');
    expect(dot).toHaveStyle({ backgroundColor: '#3b6fd4' });
  });

  it('메모를 삭제하면 목록에서 사라진다', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: '새 메모 작성' }));
    await user.type(screen.getByLabelText('제목'), '삭제대상');
    await user.click(screen.getByRole('button', { name: '저장' }));

    await user.click(screen.getByRole('button', { name: '삭제' }));
    // 확인 다이얼로그
    const dialog = screen.getByRole('alertdialog');
    await user.click(within(dialog).getByRole('button', { name: '삭제' }));

    expect(screen.queryByText('삭제대상')).not.toBeInTheDocument();
    expect(screen.getByText('메모를 선택하거나 새 메모를 작성하세요')).toBeInTheDocument();
  });

  it('삭제 확인 다이얼로그는 Escape로 닫히고 메모는 유지된다', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: '새 메모 작성' }));
    await user.type(screen.getByLabelText('제목'), '유지대상');
    await user.click(screen.getByRole('button', { name: '저장' }));

    await user.click(screen.getByRole('button', { name: '삭제' }));
    expect(screen.getByRole('alertdialog')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    // 취소되었으므로 메모는 그대로 남아 있다.
    const list = screen.getByRole('list', { name: '메모 목록' });
    expect(within(list).getByText('유지대상')).toBeInTheDocument();
  });

  it('새로고침(재마운트) 후에도 메모가 유지된다', async () => {
    const user = userEvent.setup();
    const { unmount } = renderApp();

    await user.click(screen.getByRole('button', { name: '새 메모 작성' }));
    await user.type(screen.getByLabelText('제목'), '영속메모');
    await user.click(screen.getByRole('button', { name: '저장' }));
    unmount();

    renderApp();
    const list = screen.getByRole('list', { name: '메모 목록' });
    expect(within(list).getByText('영속메모')).toBeInTheDocument();
  });
});
