import { useState } from "react";

// Common mistake: two components each keep their OWN copy of the order. They start equal, then drift apart.
const start = [
  { id: "1", label: "Chai", amount: 350 },
  { id: "2", label: "Mandazi", amount: 120 },
];

function OrderSummary() {
  const [order] = useState(start);
  return <p>Items in your order: {order.length}</p>;
}

function OrderList() {
  const [order, setOrder] = useState(start);
  return (
    <div>
      <ul>
        {order.map((item) => (
          <li key={item.id}>{item.label}</li>
        ))}
      </ul>
      <button onClick={() => setOrder([...order, { id: crypto.randomUUID(), label: "Samosa", amount: 80 }])}>Add Samosa</button>
    </div>
  );
}

export default function TwoStates() {
  return (
    <>
      <OrderSummary />
      <OrderList />
    </>
  );
}
