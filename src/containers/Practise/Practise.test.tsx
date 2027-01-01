import { screen, render } from '@testing-library/react';
import Practise from './Practise';

describe('Practise', () => {
  // STUB! was previously trying to test this inside Question.test.tsx
  it('should update the score if the correct answer is submitted', () => {
    render(<Practise />);
    expect(screen.getByText(/Begin/)).toBeInTheDocument();
  });
});
