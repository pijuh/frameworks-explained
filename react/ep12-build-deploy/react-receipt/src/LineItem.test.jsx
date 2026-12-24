import { it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import LineItem from './LineItem.jsx'

it('shows the label and the amount', () => {
  render(<LineItem label="Chai" amount={350} />);
  expect(screen.getByText('Chai: KES 350')).toBeInTheDocument();
});
