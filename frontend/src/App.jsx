import { useState } from "react";
import Login from "./components/Login";
import Todo from "./components/Todo";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  return token ? <Todo setToken={setToken} /> : <Login setToken={setToken} />;
}