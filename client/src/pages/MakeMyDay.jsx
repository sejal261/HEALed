import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function MakeMyDay() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const loadTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async () => {
    if (!task.trim()) return;
    await API.post("/tasks", { task });
    setTask("");
    loadTasks();
  };

  const startEditing = (t) => {
    setEditingId(t._id);
    setEditText(t.task);
  };

  const saveEdit = async (id) => {
    if (!editText.trim()) return;
    await API.put(`/tasks/${id}`, { task: editText });
    setEditingId(null);
    loadTasks();
  };

  const deleteTask = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      await API.delete(`/tasks/${id}`);
      loadTasks();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container" style={{ paddingTop: '2rem' }}>
        <h2 className="text-3xl font-bold mb-6 text-center" style={{ color: 'var(--secondary-dark)' }}>Make My Day ☀️</h2>

        <div className="glass-card mb-8">
          <div className="flex gap-4">
            <input
              className="input flex-1"
              placeholder="What do you want to achieve today?"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTask()}
            />
            <button onClick={addTask} className="btn btn-secondary">Add Task</button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {tasks.map((t) => (
            <div key={t._id} className="glass-card p-4 flex items-center justify-between gap-3" style={{ padding: '1rem' }}>

              {editingId === t._id ? (
                <div className="flex flex-1 gap-2">
                  <input
                    className="input flex-1 py-1"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    autoFocus
                  />
                  <button onClick={() => saveEdit(t._id)} className="btn btn-primary px-3 py-1 text-sm">Save</button>
                  <button onClick={() => setEditingId(null)} className="btn bg-gray-300 px-3 py-1 text-sm text-gray-700">Cancel</button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 flex-1">
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--secondary)' }}></div>
                    <span className="text-lg">{t.task}</span>
                  </div>
                  <div className="flex gap-2 opacity-80">
                    <button
                      onClick={() => startEditing(t)}
                      className="p-2 hover:bg-gray-100 rounded-full text-blue-500 transition"
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => deleteTask(t._id)}
                      className="p-2 hover:bg-gray-100 rounded-full text-red-500 transition"
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
          {tasks.length === 0 && (
            <p className="text-center text-muted">No tasks yet. Plan your day!</p>
          )}
        </div>
      </div>
    </div>
  );
}
