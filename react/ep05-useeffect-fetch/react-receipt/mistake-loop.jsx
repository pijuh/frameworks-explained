import { useEffect, useState } from "react";

// Common mistake: an effect with no dependency array that sets state. Every render runs the effect,
// and every effect causes another render.
export default function LoopMistake() {
  const [renders, setRenders] = useState(0);

  useEffect(() => {
    setRenders(renders + 1);
  });

  return <p>Renders: {renders}</p>;
}
