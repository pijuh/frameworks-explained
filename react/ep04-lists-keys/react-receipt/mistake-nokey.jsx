// Common mistake: a list without keys. React warns, because it cannot tell which item is which when the list changes.
import LineItem from "./src/LineItem.jsx";

export default function NoKeyList() {
  const items = [
    { id: 1, label: "Chai", amount: 350 },
    { id: 2, label: "Mandazi", amount: 120 },
  ];

  return (
    <ul>
      {items.map((item) => (
        <LineItem label={item.label} amount={item.amount} />
      ))}
    </ul>
  );
}
