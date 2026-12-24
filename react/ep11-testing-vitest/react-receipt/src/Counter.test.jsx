import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Counter from './Counter.jsx'

it('counts customers and says thank you', async () => {
  const user = userEvent.setup();
  render(<Counter />);
  expect(screen.queryByText('Thank you for ordering!')).not.toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Serve a customer' }));

  expect(screen.getByText('Customers served: 1')).toBeInTheDocument();
  expect(screen.getByText('Thank you for ordering!')).toBeInTheDocument();
});
