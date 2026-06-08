import { render, screen } from '@testing-library/react';
import ProgressBar from './ProgressBar.jsx';

describe('ProgressBar', () => {
  test('shows the progress percentage', () => {
    render(<ProgressBar value={72} label="Test progress" />);
    expect(screen.getByText('72%')).toBeInTheDocument();
  });
});
