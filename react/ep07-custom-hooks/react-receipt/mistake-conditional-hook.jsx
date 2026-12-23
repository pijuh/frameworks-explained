import { useState } from "react";

// Common mistake: a hook called inside a condition. The number of hooks changes between renders.
export default function ConditionalHook() {
  const [showTip, setShowTip] = useState(false);

  if (showTip) {
    const [tipPercent] = useState(10);
    return <p>Tip rate: {tipPercent} percent</p>;
  }

  return <button onClick={() => setShowTip(true)}>Show tip</button>;
}
