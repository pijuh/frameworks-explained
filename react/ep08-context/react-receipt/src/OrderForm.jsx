import { useState } from "react";

// Controlled inputs: the box shows the value from state, and each keystroke calls onChange to store it.
export default function OrderForm() {
  const [customer, setCustomer] = useState("");
  const [request, setRequest] = useState("");
  const [saved, setSaved] = useState("");

  function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    setSaved(request);
    setRequest("");
  }

  return (
    <div>
      <h2>Order for {customer || "guest"}</h2>
      <input
        value={customer}
        onChange={(event) => setCustomer(event.target.value)}
        placeholder="Customer name"
      />
      <form onSubmit={handleSubmit}>
        <input
          value={request}
          onChange={(event) => setRequest(event.target.value)}
          placeholder="Special request"
        />
        <button type="submit">Save request</button>
      </form>
      <p>Last request: {saved || "none yet"}</p>
    </div>
  );
}
