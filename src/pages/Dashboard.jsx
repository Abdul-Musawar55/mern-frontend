import axios from "axios";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Trash2 } from "lucide-react";

export default function Dashboard() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const token = localStorage.getItem("token");

  const load = async () => {
    const res = await axios.get("https://mern-backend-production-0a1a.up.railway.app/api/todos", {
      headers: { Authorization: token }
    });
    setTodos(res.data);
  };

  const add = async () => {
    if (!task.trim()) return;
    await axios.post(
      "https://mern-backend-production-0a1a.up.railway.app/api/todos",
      { task },
      { headers: { Authorization: token } }
    );
    setTask("");
    load();
  };

  const del = async (id) => {
    await axios.delete(`https://mern-backend-production-0a1a.up.railway.app/api/todos/${id}`, {
      headers: { Authorization: token }
    });
    load();
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="dashboard-page">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="dashboard-card"
      >
        <h1 className="text-4xl font-bold mb-8 text-gradient">Your Tasks</h1>

        <div className="task-input-container">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="form-input"
            placeholder="Add a new task..."
          />
          <button 
            onClick={add}
            className="btn-primary"
          >
            + Add Task
          </button>
        </div>

        <div className="task-list">
          {todos.length === 0 ? (
            <div className="text-center py-12 text-gray">
              <p className="text-xl">No tasks yet. Create one to get started!</p>
            </div>
          ) : (
            todos.map(t => (
              <motion.div
                key={t._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="task-item"
              >
                <span className="task-text">{t.task}</span>

                <button 
                  onClick={() => del(t._id)} 
                  className="btn-delete"
                  title="Delete task"
                >
                  <Trash2 size={18} />
                </button>
              </motion.div>
            ))
          )}
        </div>

      </motion.div>  
    </div>

  );
}
