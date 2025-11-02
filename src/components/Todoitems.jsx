import { useState } from "react";

function TodoItem({ todo, editTodo, deleteTodo, toggleTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleEdit = () => {
    editTodo(todo.id, text);
    setIsEditing(false);
  };

  return (
    <div
      className={`flex items-center justify-between bg-gray-800 rounded-lg p-2 mb-2 ${
        todo.completed ? "opacity-60 line-through" : ""
      }`}
    >
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="cursor-pointer "
        />

        {isEditing ? (
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="bg-transparent border-b border-gray-500 outline-none text-white"
          />
        ) : (
          <span>{todo.text}</span>
        )}
      </div>

      <div className="flex gap-2">
        {isEditing ? (
          <button onClick={handleEdit} className="text-green-400">
            💾
          </button>
        ) : (
          <button onClick={() => setIsEditing(true)} className="text-blue-400">
            ✏️
          </button>
        )}
        <button onClick={() => deleteTodo(todo.id)} className="text-red-400">
          ❌
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
