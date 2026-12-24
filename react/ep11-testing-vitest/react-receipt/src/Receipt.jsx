import { useEffect, useState } from "react";
import LineItem from "./LineItem.jsx";
import { useOrder } from "./OrderContext.jsx";
import { subtotalOf, tipFor } from "./money.js";

// The order comes from context now, not from props.
export default function Receipt({ shopName }) {
  const { order, clearOrder } = useOrder();
  const [tipPercent, setTipPercent] = useState(10);

  const subtotal = subtotalOf(order);
  const tip = tipFor(subtotal, tipPercent);

  // Keep the browser tab title in step with the order. Runs after a render, only when the count changes.
  useEffect(() => {
    document.title = `Seeker Cafe: ${order.length} items`;
  }, [order.length]);

  return (
    <section>
      <h1>{shopName}</h1>
      {order.length === 0 ? (
        <p>Your order is empty.</p>
      ) : (
        <ul>
          {order.map((item) => (
            <LineItem key={item.id} label={item.label} amount={item.amount} />
          ))}
          <LineItem label="Tip" amount={tip} />
        </ul>
      )}
      <p>Tip rate: {tipPercent} percent</p>
      <button onClick={() => setTipPercent(0)}>No tip</button>
      <button onClick={() => setTipPercent(10)}>10 percent</button>
      <button onClick={() => setTipPercent(20)}>20 percent</button>
      <button onClick={clearOrder}>Clear order</button>
    </section>
  );
}
