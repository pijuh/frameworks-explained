// A wrapper component. Whatever you put between <Card> and </Card> arrives as the children prop.
export default function Card({ title, children }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      {children}
    </div>
  );
}
