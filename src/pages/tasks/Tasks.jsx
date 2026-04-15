import { useState, useEffect } from "react";
import { useNotifications } from "../notifications/NotificationContext";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function TaskManager() {

  const { addNotification } = useNotifications();

  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("tasks");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title,
      priority,
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    addNotification(`New task added: ${title}`, "task");

    setTitle("");
    setPriority("Medium");
  };

  const toggleComplete = (id) => {
    const task = tasks.find(t => t.id === id);

    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );

    addNotification(
      task.completed
        ? `Task marked pending: ${task.title}`
        : `Task completed: ${task.title}`,
      "task"
    );
  };

  const deleteTask = (id) => {
    const task = tasks.find(t => t.id === id);
    setTasks(tasks.filter((t) => t.id !== id));
    addNotification(`Task deleted: ${task.title}`, "task");
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed") return task.completed;
    if (filter === "Pending") return !task.completed;
    return true;
  });

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div style={{ minHeight: "100vh", background: "#F1F5F9", padding: "20px" }}>

      <h4 className="fw-bold mb-4" style={{ color: "#0F172A" }}>
        📝 Task Manager
      </h4>

      {/* 🔥 KPI CARDS */}
      <div className="row g-4 mb-4">

        {[
          {
            title: "Total Tasks",
            value: total,
            gradient: "linear-gradient(135deg, #1E3A8A, #3B82F6)",
            icon: "📋"
          },
          {
            title: "Completed",
            value: completed,
            gradient: "linear-gradient(135deg, #059669, #10B981)",
            icon: "✅"
          },
          {
            title: "Pending",
            value: pending,
            gradient: "linear-gradient(135deg, #EA580C, #F97316)",
            icon: "⏳"
          }
        ].map((card, i) => (
          <div className="col-md-4" key={i}>
            <div
              className="p-3 rounded-4 shadow-sm text-white"
              style={{ background: card.gradient }}
            >
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <small>{card.title}</small>
                  <h3 className="fw-bold">{card.value}</h3>
                </div>
                <div style={{ fontSize: "28px" }}>
                  {card.icon}
                </div>
              </div>
            </div>
          </div>
        ))}

      </div>

      {/* ➕ ADD TASK */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body">

          <h5 className="mb-3 fw-semibold" style={{ color: "#1E3A8A" }}>
            Add New Task
          </h5>

          <form onSubmit={addTask} className="row g-3">

            {/* TASK NAME */}
            <div className="col-md-6">
              <label className="form-label fw-semibold">
                Enter Task Name
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="form-control rounded-3"
                placeholder="Enter task..."
              />
            </div>

            {/* PRIORITY */}
            <div className="col-md-3">
              <label className="form-label fw-semibold">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="form-select rounded-3"
              >
                <option value="High">🔴 High</option>
                <option value="Medium">🟡 Medium</option>
                <option value="Low">🟢 Low</option>
              </select>
            </div>

            {/* BUTTON */}
            <div className="col-md-3 d-flex align-items-end">
              <button className="w-100" style={primaryBtn}>
                Add Task
              </button>
            </div>

          </form>
        </div>
      </div>

      {/* 🔍 FILTER */}
      <div className="mb-3 d-flex gap-2 flex-wrap">
        {["All", "Completed", "Pending"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              ...filterBtn,
              background: filter === f ? "#1E3A8A" : "white",
              color: filter === f ? "white" : "#1E3A8A"
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* 📋 TASK LIST */}
      <div className="card border-0 shadow-sm rounded-4 p-3">

        {filteredTasks.length === 0 && (
          <p className="text-muted">No tasks found...</p>
        )}

        {filteredTasks.map((task) => (
          <div key={task.id} style={taskCard}>

            <div>
              <h6 className={task.completed ? "text-decoration-line-through text-muted" : ""}>
                {task.title}
              </h6>

              <span style={priorityBadge(task.priority)}>
                {task.priority}
              </span>
            </div>

            <div className="d-flex gap-2">
              <button
                onClick={() => toggleComplete(task.id)}
                style={completeBtn}
              >
                <i className="bi bi-check-lg"></i>
              </button>

              <button
                onClick={() => deleteTask(task.id)}
                style={deleteBtn}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

/* 🎨 STYLES */

const primaryBtn = {
  background: "#1E3A8A",
  color: "white",
  border: "none",
  padding: "10px",
  borderRadius: "10px",
};

const filterBtn = {
  border: "1px solid #1E3A8A",
  padding: "6px 14px",
  borderRadius: "8px",
};

const taskCard = {
  background: "#ffffff",
  border: "1px solid #e5e7eb",
  padding: "12px",
  borderRadius: "12px",
  marginBottom: "10px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const priorityBadge = (priority) => ({
  background:
    priority === "High" ? "#DC2626" :
    priority === "Medium" ? "#F59E0B" :
    "#10B981",
  color: "white",
  padding: "4px 10px",
  borderRadius: "8px",
  fontSize: "12px"
});

const completeBtn = {
  background: "#10B981",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "6px 10px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const deleteBtn = {
  background: "#EF4444",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "6px 10px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};