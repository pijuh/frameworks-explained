import Receipt from "./Receipt.jsx";
import Counter from "./Counter.jsx";
import OrderForm from "./OrderForm.jsx";
import Menu from "./Menu.jsx";

// The form comes first, then the receipt, the menu loaded from menu.json, and the counter.
export default function App() {
  return (
    <>
      <OrderForm />
      <Receipt shopName="Seeker Cafe" />
      <Menu url="/menu.json" />
      <Counter />
    </>
  );
}
