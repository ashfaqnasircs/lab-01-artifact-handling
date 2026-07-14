import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Vite + React heading', () => {
  render(<App />);
  const heading = screen.getByText(/Vite \+ React/i);
  expect(heading).toBeInTheDocument();
});

test('renders counter button', () => {
  render(<App />);
  const button = screen.getByRole('button', { name: /count is 0/i });
  expect(button).toBeInTheDocument();
});