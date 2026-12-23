import { useState } from "react";
import Receipt from "./Receipt.jsx";
import Counter from "./Counter.jsx";
import OrderForm from "./OrderForm.jsx";
import Menu from "./Menu.jsx";
import Card from "./Card.jsx";

// The order now lives here, in the closest parent of everything that needs it.
export default function App() {
  const [order, setOrder] = useState([
    { id: "1", label: "Chai", amount: 350 },
    { id: "2", label: "Mandazi", amount: 120 },
  ]);

  function addItem(item) {
    setOrder([...order, { ...item, id: crypto.randomUUID() }]);
  }

  function clearOrder() {
    setOrder([]);
  }

  return (
    <>
      <p>Items in your order: {order.length}</p>
      <Card title="Receipt">
        <Receipt shopName="Seeker Cafe" order={order} onClear={clearOrder} />
      </Card>
      <Card title="Menu">
        <Menu url="/menu.json" onAdd={addItem} />
      </Card>
      <OrderForm />
      <Counter />
    </>
  );
}
