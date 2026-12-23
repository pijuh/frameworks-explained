import Receipt from "./Receipt.jsx";
import Counter from "./Counter.jsx";
import OrderForm from "./OrderForm.jsx";
import Menu from "./Menu.jsx";
import Card from "./Card.jsx";
import Special from "./Special.jsx";
import { useLocalStorage } from "./useLocalStorage.js";

const startOrder = [
  { id: "1", label: "Chai", amount: 350 },
  { id: "2", label: "Mandazi", amount: 120 },
];

// The order lives in App, and useLocalStorage keeps it in the browser between visits.
export default function App() {
  const [order, setOrder] = useLocalStorage("seeker-order", startOrder);

  function addItem(item) {
    setOrder([...order, { ...item, id: crypto.randomUUID() }]);
  }

  function clearOrder() {
    setOrder([]);
  }

  return (
    <>
      <p>Items in your order: {order.length}</p>
      <Special />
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
