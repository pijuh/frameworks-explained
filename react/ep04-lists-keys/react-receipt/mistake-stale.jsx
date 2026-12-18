// Common mistake: two updates in one click, both reading the same old value.
import { useState } from "react";

export default function StaleCounter() {
  const [served, setServed] = useState(0);

  return (
    <div>
      <p>Customers served: {served}</p>
      <button onClick={() => { setServed(served + 1); setServed(served + 1); }}>Serve two</button>
    </div>
  );
}
