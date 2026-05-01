import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:5000";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("all");

  const fetchTasks = async () => {
    const res = await axios.get(`${API}/tasks`);
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!title.trim()) return;
    await axios.post(`${API}/tasks`, { title });
    setTitle("");
    fetchTasks();
  };

  const toggleTask = async (task) => {
    await axios.patch(`${API}/tasks/${task._id}`, {
      completed: !task.completed,
    });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/tasks/${id}`);
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Filter logic
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.heading}>📝 Task Manager</h1>

        {/* Input */}
        <div style={styles.inputBox}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a new task..."
            style={styles.input}
          />
          <button onClick={addTask} style={styles.addBtn}>
            Add
          </button>
        </div>

        {/* Filters */}
        <div style={styles.filters}>
          <button
            onClick={() => setFilter("all")}
            style={filter === "all" ? styles.activeFilter : styles.filterBtn}
          >
            All
          </button>
          <button
            onClick={() => setFilter("pending")}
            style={filter === "pending" ? styles.activeFilter : styles.filterBtn}
          >
            Pending
          </button>
          <button
            onClick={() => setFilter("completed")}
            style={filter === "completed" ? styles.activeFilter : styles.filterBtn}
          >
            Completed
          </button>
        </div>

        {/* Task List */}
        <div style={styles.list}>
          {filteredTasks.length === 0 ? (
            <p style={styles.empty}>No tasks found 🚀</p>
          ) : (
            filteredTasks.map((task) => (
              <div key={task._id} style={styles.task}>
                <div style={styles.left}>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task)}
                  />

                  <span
                    style={{
                      ...styles.text,
                      textDecoration: task.completed ? "line-through" : "none",
                      color: task.completed ? "#aaa" : "#333",
                    }}
                  >
                    {task.title}
                  </span>
                </div>

                <button
                  onClick={() => deleteTask(task._id)}
                  style={styles.deleteBtn}
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

// 🎨 Styles
const styles = {
  page: {
    height: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "sans-serif",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    width: "420px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
  },
  inputBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  addBtn: {
    background: "#667eea",
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  filters: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
  },
  filterBtn: {
    padding: "5px 10px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    background: "#f5f5f5",
    cursor: "pointer",
  },
  activeFilter: {
    padding: "5px 10px",
    borderRadius: "6px",
    background: "#667eea",
    color: "#fff",
    cursor: "pointer",
  },
  list: {
    maxHeight: "300px",
    overflowY: "auto",
  },
  task: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px",
    borderRadius: "8px",
    background: "#f5f5f5",
    marginBottom: "10px",
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  text: {
    fontSize: "14px",
  },
  deleteBtn: {
    background: "red",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: "5px 10px",
    cursor: "pointer",
  },
  empty: {
    textAlign: "center",
    color: "#777",
  },
};