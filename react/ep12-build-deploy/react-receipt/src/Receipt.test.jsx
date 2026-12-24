import { it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { OrderProvider } from './OrderContext.jsx'
import Receipt from './Receipt.jsx'

beforeEach(() => localStorage.clear());

function renderReceipt() {
  render(
    <OrderProvider>
      <Receipt shopName="Seeker Cafe" />
    </OrderProvider>
  );
}

it('starts with a 10 percent tip', () => {
  renderReceipt();
  expect(screen.getByText('Tip: KES 47')).toBeInTheDocument();
});

it('changes the tip when you pick 20 percent', async () => {
  const user = userEvent.setup();
  renderReceipt();
  await user.click(screen.getByRole('button', { name: '20 percent' }));
  expect(screen.getByText('Tip: KES 94')).toBeInTheDocument();
});

it('shows the empty message after Clear order', async () => {
  const user = userEvent.setup();
  renderReceipt();
  await user.click(screen.getByRole('button', { name: 'Clear order' }));
  expect(screen.getByText('Your order is empty.')).toBeInTheDocument();
  expect(screen.queryByRole('listitem')).toBeNull();
});
