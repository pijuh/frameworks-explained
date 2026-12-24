import { Link, useNavigate, useParams } from "react-router";
import { useFetch } from "../useFetch.js";
import { useOrder } from "../OrderContext.jsx";

// /menu/3 shows the item whose id is 3. The id comes from the address.
export default function ItemPage() {
  const { id } = useParams();
  const { data: menu, loading } = useFetch("/menu.json");
  const { addItem } = useOrder();
  const navigate = useNavigate();

  if (loading) return <p>Loading...</p>;
  const item = menu.find((m) => m.id === Number(id));
  if (!item) return <p>No item with id {id}. <Link to="/menu">Back to the menu</Link></p>;

  function addAndGo() {
    addItem(item);
    navigate("/order");
  }

  return (
    <section className="mx-auto my-4 max-w-md rounded-xl border border-gray-200 p-4">
      <h2 className="text-2xl font-bold">{item.label}</h2>
      <p className="my-2 text-gray-600">KES {item.amount}</p>
      <button onClick={addAndGo} className="rounded-lg bg-violet-600 px-4 py-2 font-medium text-white hover:bg-violet-700">
        Add {item.label}
      </button>
    </section>
  );
}
