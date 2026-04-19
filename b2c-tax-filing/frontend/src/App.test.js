import { render, screen } from '@testing-library/react';
import App from './App';

test('renders register page by default', () => {
  render(<App />);
  const heading = screen.getByText(/create account/i);
  expect(heading).toBeInTheDocument();
});
