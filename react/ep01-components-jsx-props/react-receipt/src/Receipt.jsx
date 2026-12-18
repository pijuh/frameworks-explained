import LineItem from "./LineItem.jsx";

// A component that uses LineItem three times, each with different props.
export default function Receipt({ shopName, tip }) {
  return (
    <section>
      <h1>{shopName}</h1>
      <ul>
        <LineItem label="Chai" amount={350} />
        <LineItem label="Mandazi" amount={120} />
        <LineItem label="Tip" amount={tip} />
      </ul>
    </section>
  );
}
