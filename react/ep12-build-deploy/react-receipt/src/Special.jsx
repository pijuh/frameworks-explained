import { useFetch } from "./useFetch.js";

// Same hook, different component: each call gets its own data, loading and error.
export default function Special() {
  const { data, loading, error } = useFetch("/special.json");

  if (loading) return <p>Loading today's special...</p>;
  if (error) return <p>No special today.</p>;
  return (
    <p>
      Today's special: {data.label}, KES {data.amount}
    </p>
  );
}
