import Receipt from "./Receipt.jsx";
import Counter from "./Counter.jsx";

// Two components side by side, wrapped in a fragment so the component has one root.
export default function App() {
  return (
    <>
      <Receipt shopName="Seeker Cafe" />
      <Counter />
    </>
  );
}
