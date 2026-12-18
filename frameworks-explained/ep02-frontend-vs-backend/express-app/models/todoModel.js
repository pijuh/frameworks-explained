// MODEL: owns the data. Swap the array for a database later.
const todos = [{ id: 1, text: "Learn what a framework is", done: true }];
let nextId = 2;

function all() {
  return todos;
}

function create(text) {
  const todo = { id: nextId++, text, done: false };
  todos.push(todo);
  return todo;
}

module.exports = { all, create };
