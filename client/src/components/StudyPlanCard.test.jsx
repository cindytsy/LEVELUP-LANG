import { render, screen } from '@testing-library/react';
import StudyPlanCard from './StudyPlanCard.jsx';

const task = {
  week: 1,
  vocabulary: 120,
  grammar: 8,
  reading: 3,
  listening: 3,
  quizzes: 4,
  mockTests: 0,
  focus: 'Build core vocabulary',
};

describe('StudyPlanCard', () => {
  test('renders weekly study tasks', () => {
    render(<StudyPlanCard task={task} />);
    expect(screen.getByText('Week 1')).toBeInTheDocument();
    expect(screen.getByText(/120 vocabulary items/i)).toBeInTheDocument();
  });
});
