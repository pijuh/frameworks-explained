import { useEffect, useState } from "react";

// Loads the menu from a URL after the first render. Each Add button sends the item up through onAdd.
export default function Menu({ url, onAdd }) {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    console.log("Menu effect: start");

    async function load() {
      try {
        const response = await fetch(url);
        const data = await response.json();
        if (!ignore) setMenu(data);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
      console.log("Menu effect: cleanup");
    };
  }, [url]);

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
