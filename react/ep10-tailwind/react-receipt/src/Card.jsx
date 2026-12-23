// A wrapper component, now styled with Tailwind utility classes.
export default function Card({ title, children }) {
  return (
    <div className="mx-auto my-4 max-w-md rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <h2 className="mb-2 text-xl font-semibold text-gray-900">{title}</h2>
      {children}
    </div>
  );
}
