import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Counter from './Counter.jsx'

it('counts customers (missing await)', async () => {
  const user = userEvent.setup();
  render(<Counter />);

  user.click(screen.getByRole('button', { name: 'Serve a customer' }));

  expect(screen.getByText('Customers served: 1')).toBeInTheDocument();
});
