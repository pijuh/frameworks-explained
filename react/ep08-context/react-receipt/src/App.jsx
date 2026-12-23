import Receipt from "./Receipt.jsx";
import Counter from "./Counter.jsx";
import OrderForm from "./OrderForm.jsx";
import Menu from "./Menu.jsx";
import Card from "./Card.jsx";
import Special from "./Special.jsx";
import OrderCount from "./OrderCount.jsx";
import { OrderProvider } from "./OrderContext.jsx";

// App no longer passes the order down. The provider makes it available to everything inside.
export default function App() {
  return (
    <OrderProvider>
      <OrderCount />
      <Special />
      <Card title="Receipt">
        <Receipt shopName="Seeker Cafe" />
      </Card>
      <Card title="Menu">
        <Menu url="/menu.json" />
      </Card>
      <OrderForm />
      <Counter />
    </OrderProvider>
  );
}
