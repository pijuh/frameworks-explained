import { BrowserRouter, Link, useSearchParams } from "react-router";
import Counter from "./src/Counter.jsx";

function PageName() {
  const [params] = useSearchParams();
  return <p>Page: {params.get("page") || "start"}</p>;
}

// Common mistake: a plain <a href> inside a React Router app reloads the whole page, and state is lost.
export default function PlainLink() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/check.html?page=a">Link to page A</Link> · <a href="/check.html?page=b">a href to page B</a>
      </nav>
      <PageName />
      <Counter />
    </BrowserRouter>
  );
}
