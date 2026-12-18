// Renders the component to an HTML string, so we can see its output in the terminal.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import TodoList from "./dist/TodoList.js";

const initialTodos = [
  { id: 1, text: "Learn what a framework is", done: true },
  { id: 2, text: "Read a React component", done: false },
  { id: 3, text: "<b>not bold</b>", done: false },
];

console.log(renderToStaticMarkup(createElement(TodoList, { initialTodos })));
