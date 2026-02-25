import { useEffect, useState } from "react";
import API from "./services/api";

function App() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await API.get("/");
    setTasks(res.data);
  };

  const toggleStatus = async (id) => {
    await API.put(`/${id}`);
    fetchTasks();
  };

  const API = import.meta.env.VITE_API_URL;

  fetch(`${API}/tasks`)

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <h1>Smart Task Board</h1>
      {tasks.map(task => (
        <div key={task._id}>
          <h3>{task.title}</h3>
          <p>{task.category} | {task.priority}</p>
          <p>Status: {task.status}</p>
          <button onClick={() => toggleStatus(task._id)}>
            Toggle
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;