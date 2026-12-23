import { Link } from "react-router";
import { useFetch } from "./useFetch.js";

// Each menu line links to its own page, /menu/1, /menu/2 and so on.
export default function Menu({ url }) {
  const { data: menu, loading, error } = useFetch(url);

  if (loading) return <p>Loading menu...</p>;
  if (error) return <p>Could not load the menu: {error}</p>;
  return (
    <ul>
      {menu.map((item) => (
        <li key={item.id}>
          <Link to={`/menu/${item.id}`}>{item.label}</Link>: KES {item.amount}
        </li>
      ))}
    </ul>
  );
}
