import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MarkdownEditor from './MarkdownEditor';

describe('MarkdownEditor', () => {
  it('기본은 편집 모드로 입력 textarea를 보여준다', () => {
    render(<MarkdownEditor content="# 제목" onChange={() => {}} />);
    expect(screen.getByLabelText('마크다운 입력')).toBeInTheDocument();
    expect(screen.queryByLabelText('마크다운 미리보기')).not.toBeInTheDocument();
  });

  it('미리보기 모드로 전환하면 마크다운을 렌더한다', async () => {
    const user = userEvent.setup();
    render(<MarkdownEditor content={'# 안녕하세요'} onChange={() => {}} />);
    await user.click(screen.getByRole('button', { name: '미리보기' }));
    const preview = screen.getByLabelText('마크다운 미리보기');
    expect(preview.querySelector('h1')).toHaveTextContent('안녕하세요');
    expect(screen.queryByLabelText('마크다운 입력')).not.toBeInTheDocument();
  });

  it('미리보기에서 GFM 표를 렌더한다', async () => {
    const user = userEvent.setup();
    const md = ['| A | B |', '| - | - |', '| 1 | 2 |'].join('\n');
    render(<MarkdownEditor content={md} onChange={() => {}} />);
    await user.click(screen.getByRole('button', { name: '미리보기' }));
    expect(screen.getByLabelText('마크다운 미리보기').querySelector('table')).toBeInTheDocument();
  });

  it('미리보기는 위험한 HTML을 살균한다', async () => {
    const user = userEvent.setup();
    render(<MarkdownEditor content={'<img src=x onerror="alert(1)">'} onChange={() => {}} />);
    await user.click(screen.getByRole('button', { name: '미리보기' }));
    const img = screen.getByLabelText('마크다운 미리보기').querySelector('img');
    // 이미지 태그는 남되 onerror 속성은 제거되어야 한다.
    expect(img?.getAttribute('onerror')).toBeNull();
  });

  it('편집 모드에서 입력하면 onChange가 호출된다', async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<MarkdownEditor content="" onChange={onChange} />);
    await user.type(screen.getByLabelText('마크다운 입력'), 'a');
    expect(onChange).toHaveBeenCalledWith('a');
  });
});
