import { useFetch } from "./useFetch.js";

// The fetching now lives in useFetch. Menu only decides what to show.
export default function Menu({ url, onAdd }) {
  const { data: menu, loading, error } = useFetch(url);

  if (loading) return <p>Loading menu...</p>;
  if (error) return <p>Could not load the menu: {error}</p>;
  return (
    <ul>
      {menu.map((item) => (
        <li key={item.id}>
          {item.label}: KES {item.amount}{" "}
          <button onClick={() => onAdd(item)}>Add {item.label}</button>
        </li>
      ))}
    </ul>
  );
}
