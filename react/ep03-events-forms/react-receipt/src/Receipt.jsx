import { useState } from "react";
import LineItem from "./LineItem.jsx";

// Receipt keeps the tip rate in state. A click calls setTipPercent, and the component draws again.
export default function Receipt({ shopName }) {
  const [tipPercent, setTipPercent] = useState(10);

  const subtotal = 350 + 120;
  const tip = (subtotal * tipPercent) / 100;

  return (
    <section>
      <h1>{shopName}</h1>
      <ul>
        <LineItem label="Chai" amount={350} />
        <LineItem label="Mandazi" amount={120} />
        <LineItem label="Tip" amount={tip} />
      </ul>
      <p>Tip rate: {tipPercent} percent</p>
      <button onClick={() => setTipPercent(0)}>No tip</button>
      <button onClick={() => setTipPercent(10)}>10 percent</button>
      <button onClick={() => setTipPercent(20)}>20 percent</button>
    </section>
  );
}
