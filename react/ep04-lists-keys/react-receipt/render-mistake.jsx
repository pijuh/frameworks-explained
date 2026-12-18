// Common mistake: a lowercase component name is treated as a plain HTML tag.
import { renderToStaticMarkup } from "react-dom/server";

function Receipt({ shopName }) {
  return <h1>{shopName}</h1>;
}

console.log(renderToStaticMarkup(<receipt shopName="Seeker Cafe" />));
console.log(renderToStaticMarkup(<Receipt shopName="Seeker Cafe" />));
