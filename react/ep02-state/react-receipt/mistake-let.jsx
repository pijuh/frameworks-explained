// Common mistake: a plain variable is not state. Changing it does not make React draw again.
export default function BrokenCounter() {
  let served = 0;

  return (
    <div>
      <p>Customers served: {served}</p>
      <button onClick={() => { served = served + 1; }}>Serve a customer</button>
    </div>
  );
}
