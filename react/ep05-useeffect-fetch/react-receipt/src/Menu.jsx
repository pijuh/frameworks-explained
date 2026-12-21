import { useEffect, useState } from "react";

// Loads the menu from a URL after the first render. The effect runs again only if the URL changes.
export default function Menu({ url }) {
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
    <section>
      <h2>Menu</h2>
      <ul>
        {menu.map((item) => (
          <li key={item.id}>
            {item.label}: KES {item.amount}
          </li>
        ))}
      </ul>
    </section>
  );
}
