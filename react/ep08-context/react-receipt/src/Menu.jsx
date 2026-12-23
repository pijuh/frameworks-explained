import { useFetch } from "./useFetch.js";
import { useOrder } from "./OrderContext.jsx";

// Menu fetches with useFetch, and adds to the order through context.
export default function Menu({ url }) {
  const { data: menu, loading, error } = useFetch(url);
  const { addItem } = useOrder();

  if (loading) return <p>Loading menu...</p>;
  if (error) return <p>Could not load the menu: {error}</p>;
  return (
    <ul>
      {menu.map((item) => (
        <li key={item.id}>
          {item.label}: KES {item.amount}{" "}
          <button onClick={() => addItem(item)}>Add {item.label}</button>
        </li>
      ))}
    </ul>
  );
}
