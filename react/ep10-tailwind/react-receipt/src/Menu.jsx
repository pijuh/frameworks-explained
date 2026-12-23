import { Link } from "react-router";
import { useFetch } from "./useFetch.js";

// Each menu line links to its own page. Tailwind classes lay the line out: name left, price right.
export default function Menu({ url }) {
  const { data: menu, loading, error } = useFetch(url);

  if (loading) return <p>Loading menu...</p>;
  if (error) return <p>Could not load the menu: {error}</p>;
  return (
    <ul className="divide-y divide-gray-100">
      {menu.map((item) => (
        <li key={item.id} className="flex justify-between py-2">
          <Link to={`/menu/${item.id}`} className="text-violet-700 hover:underline">
            {item.label}
          </Link>
          <span className="text-gray-600">KES {item.amount}</span>
        </li>
      ))}
    </ul>
  );
}
