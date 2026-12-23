import { createContext, useContext } from "react";
import { useLocalStorage } from "./useLocalStorage.js";

const OrderContext = createContext(null);

const startOrder = [
  { id: "1", label: "Chai", amount: 350 },
  { id: "2", label: "Mandazi", amount: 120 },
];

// The provider owns the order. Any component inside it can read it with useOrder().
export function OrderProvider({ children }) {
  const [order, setOrder] = useLocalStorage("seeker-order", startOrder);

  function addItem(item) {
    setOrder([...order, { ...item, id: crypto.randomUUID() }]);
  }

  function clearOrder() {
    setOrder([]);
  }

  return <OrderContext value={{ order, addItem, clearOrder }}>{children}</OrderContext>;
}

// A custom hook: read the order, with a clear error if the provider is missing.
export function useOrder() {
  const value = useContext(OrderContext);
  if (value === null) {
    throw new Error("useOrder must be used inside <OrderProvider>");
  }
  return value;
}
