import { useEffect, useState } from "react";
import axios from "axios";

export default function Todo({ setToken }) {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const token = localStorage.getItem("token");

  const fetchTodos = async () => {
    const res = await axios.get("http://localhost:5000/api/todos", {
      headers: { Authorization: token },
    });
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    await axios.post(
      "http://localhost:5000/api/todos",
      { text },
      { headers: { Authorization: token } }
    );
    setText("");
    fetchTodos();
  };

  const toggle = async (id) => {
    await axios.put(
      `http://localhost:5000/api/todos/${id}`,
      {},
      { headers: { Authorization: token } }
    );
    fetchTodos();
  };

  const del = async (id) => {
    await axios.delete(`http://localhost:5000/api/todos/${id}`, {
      headers: { Authorization: token },
    });
    fetchTodos();
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <div className="flex justify-center mt-10">
      <div className="w-96 bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-bold mb-4 text-center">Todo App</h2>

        <button
          onClick={logout}
          className="w-full bg-black text-white py-2 rounded mb-3"
        >
          Logout
        </button>

        <div className="flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="flex-1 p-2 border rounded"
            placeholder="Add task..."
          />
          <button
            onClick={addTodo}
            className="bg-blue-500 text-white px-4 rounded"
          >
            Add
          </button>
        </div>

        <div className="mt-4">
          {todos.map((t) => (
            <div
              key={t._id}
              className="flex justify-between items-center bg-gray-100 p-2 rounded mt-2"
            >
              <span
                onClick={() => toggle(t._id)}
                className={`cursor-pointer ${
                  t.completed ? "line-through text-gray-500" : ""
                }`}
              >
                {t.text}
              </span>

              <button
                onClick={() => del(t._id)}
                className="text-red-500"
              >
                X
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}