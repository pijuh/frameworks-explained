import { Link } from "react-router";

export default function NotFound() {
  return (
    <section>
      <h2>Page not found</h2>
      <Link to="/">Go to the home page</Link>
    </section>
  );
}
