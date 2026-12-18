import { useState } from "react";

// A second piece of state. Each Counter on the page keeps its own number.
export default function Counter() {
  const [served, setServed] = useState(0);

  return (
    <div>
      <p>Customers served: {served}</p>
      <button onClick={() => setServed(served + 1)}>Serve a customer</button>
    </div>
  );
}
