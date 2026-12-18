// Server-side render check: prints the HTML that the App component produces.
import { renderToStaticMarkup } from "react-dom/server";
import App from "./src/App.jsx";

console.log(renderToStaticMarkup(<App />));
