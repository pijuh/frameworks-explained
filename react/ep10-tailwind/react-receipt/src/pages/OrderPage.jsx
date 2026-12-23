import Card from "../Card.jsx";
import Receipt from "../Receipt.jsx";
import OrderForm from "../OrderForm.jsx";

export default function OrderPage() {
  return (
    <>
      <Card title="Receipt">
        <Receipt shopName="Seeker Cafe" />
      </Card>
      <OrderForm />
    </>
  );
}
