// Component: data in, HTML out.
function TodoItem(todo) {
  return `
    <li class="${todo.done ? "done" : ""}">
      <span>${escapeHTML(todo.text)}</span>
      <button data-action="toggle" data-id="${todo.id}">Done</button>
      <button data-action="remove" data-id="${todo.id}">Delete</button>
    </li>`;
}

function TodoApp(state) {
  const left = state.todos.filter((t) => !t.done).length;
  return `<ul>${state.todos.map(TodoItem).join("")}</ul>
    <p id="count">${left} left</p>`;
}

// Actions only change data. They never touch the page.
const actions = {
  add(state) {
    const input = document.querySelector("#new-todo");
    const text = input.value.trim();
    if (text === "") return;
    state.todos.push({ id: state.nextId++, text, done: false });
    input.value = "";
  },
  toggle(state, id) {
    const todo = state.todos.find((t) => t.id === id);
    todo.done = !todo.done;
  },
  remove(state, id) {
    state.todos = state.todos.filter((t) => t.id !== id);
  },
};

createApp({
  root: document.querySelector("#app"),
  state: { todos: [], nextId: 1 },
  view: TodoApp,
  actions,
});
