import OrderCount from "./src/OrderCount.jsx";

// Common mistake: a component that reads the order, rendered outside <OrderProvider>.
export default function NoProvider() {
  return <OrderCount />;
}
