import { useState } from "react";

// A second piece of state. The thank-you line only appears once at least one customer is served.
export default function Counter() {
  const [served, setServed] = useState(0);

  return (
    <div>
      <p>Customers served: {served}</p>
      {served > 0 && <p>Thank you for ordering!</p>}
      <button onClick={() => setServed(served + 1)}>Serve a customer</button>
    </div>
  );
}
