// The receipt maths, in plain functions, so it can be tested on its own.
export function subtotalOf(order) {
  return order.reduce((sum, item) => sum + item.amount, 0);
}

export function tipFor(subtotal, percent) {
  return Math.round((subtotal * percent) / 100);
}
