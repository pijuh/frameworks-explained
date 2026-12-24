import { useOrder } from "./OrderContext.jsx";

// Reads the order straight from context: no props needed.
export default function OrderCount() {
  const { order } = useOrder();
  return <p>Items in your order: {order.length}</p>;
}
