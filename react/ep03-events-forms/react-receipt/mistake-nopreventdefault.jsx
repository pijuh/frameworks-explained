// Common mistake: the submit handler never calls preventDefault, so the browser does its own form submit.
import { useState } from "react";

export default function NoPrevent() {
  const [saved, setSaved] = useState("");

  return (
    <form onSubmit={() => setSaved("saved")}>
      <p>{saved || "not saved yet"}</p>
      <button type="submit">Save</button>
    </form>
  );
}
