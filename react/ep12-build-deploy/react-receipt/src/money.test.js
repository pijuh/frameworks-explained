import { describe, it, expect } from 'vitest'
import { subtotalOf, tipFor } from './money.js'

describe('subtotalOf', () => {
  it('adds up every item', () => {
    const order = [{ amount: 350 }, { amount: 120 }];
    expect(subtotalOf(order)).toBe(470);
  });

  it('is 0 for an empty order', () => {
    expect(subtotalOf([])).toBe(0);
  });
});

describe('tipFor', () => {
  it('works out 10 percent', () => {
    expect(tipFor(470, 10)).toBe(47);
  });

  it('rounds to whole shillings', () => {
    expect(tipFor(125, 10)).toBe(13);
  });
});
