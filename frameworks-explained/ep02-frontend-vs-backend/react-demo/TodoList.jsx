import { useState } from "react";

// A React component: a function that takes props and returns UI.
export default function TodoList({ initialTodos = [] }) {
  // STATE: data that can change. React re-renders when it does.
  const [todos, setTodos] = useState(initialTodos);
  const [text, setText] = useState("");

  function add() {
    if (text.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text: text.trim(), done: false }]);
    setText("");
  }

  function toggle(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  const left = todos.filter((t) => !t.done).length;

  // VIEW: describe what the page should look like for this state.
  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={add}>Add</button>
      <ul>
        {todos.map((t) => (
          <li key={t.id} className={t.done ? "done" : ""}>
            {t.text} <button onClick={() => toggle(t.id)}>Done</button>
          </li>
        ))}
      </ul>
      <p>{left} left</p>
    </div>
  );
}
