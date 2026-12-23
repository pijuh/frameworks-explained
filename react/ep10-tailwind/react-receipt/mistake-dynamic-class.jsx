import { useEffect } from "react";

// Common mistake: building a class name from pieces. Tailwind only generates classes it can find, written out in full.
export default function DynamicClass() {
  const color = "emerald";

  useEffect(() => {
    for (const b of document.querySelectorAll("button")) {
      console.log(`${b.textContent}: background ${getComputedStyle(b).backgroundColor}`);
    }
  }, []);

  return (
    <div className="p-4">
      <button className={`bg-${color}-600 px-4 py-2 text-white`}>Built from pieces</button>{" "}
      <button className="bg-sky-600 px-4 py-2 text-white">Written in full</button>
    </div>
  );
}
