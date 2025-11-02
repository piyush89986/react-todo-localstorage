import { useState, useEffect } from "react";
import TodoForm from "./components/Todoform";
import TodoItem from "./components/Todoitems.jsx";

function App() {
  // 🧠 Load todos from localStorage initially
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  // 🧩 Add Todo
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([newTodo, ...todos]);
  };

  // ✏️ Edit Todo
  const editTodo = (id, updatedText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: updatedText } : todo
      )
    );
  };

  // ❌ Delete Todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // ☑️ Toggle Complete
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // 💾 Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className="bg-gray-900 min-h-screen text-white flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">React Todo App</h1>

      <TodoForm addTodo={addTodo} />

      <div className="w-full max-w-md mt-4">
        {todos.length === 0 ? (
          <p className="text-gray-400 text-center">No todos yet — add one!</p>
        ) : (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              editTodo={editTodo}
              deleteTodo={deleteTodo}
              toggleTodo={toggleTodo}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;
