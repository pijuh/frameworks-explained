import Receipt from "./Receipt.jsx";

// The top component. It passes shopName and tip down to Receipt as props.
export default function App() {
  return <Receipt shopName="Seeker Cafe" tip={47} />;
}
