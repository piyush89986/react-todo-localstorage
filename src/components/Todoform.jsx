import { useState } from "react";

function TodoForm({ addTodo }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    addTodo(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md mb-4">
      <input
        type="text"
        placeholder="Write a todo..."
        className="flex-1 rounded-l-lg p-2 text-black outline-none bg-white"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        type="submit"
        className="bg-green-500 hover:bg-green-600 px-4 rounded-r-lg"
      >
        Add
      </button>
    </form>
  );
}

export default TodoForm;
