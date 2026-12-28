import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the portfolio hero and primary call to action', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { level: 1, name: /I build fast web apps/i })
  ).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /see selected work/i })).toBeInTheDocument();
});
