import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import { getRole } from "../utils/auth";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);

  const role = getRole();

  const [form, setForm] = useState({
    title: "",
    description: "",
    projectId: "",
    assignedTo: "",
    dueDate: ""
  });

  useEffect(() => {
    fetchTasks();
    fetchProjects();
    fetchUsers();
  }, []);

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  const fetchProjects = async () => {
    const res = await API.get("/projects");
    setProjects(res.data);
  };

  const fetchUsers = async () => {
    const res = await API.get("/users");
    setUsers(res.data);
  };

  const createTask = async () => {
    if (!form.title) return alert("Title required");
    if (!form.projectId) return alert("Select project");
    if (!form.assignedTo) return alert("Select user");

    await API.post("/tasks", form);
    alert("Task created");
    fetchTasks();
  };

  const updateStatus = async (id) => {
    await API.put(`/tasks/${id}/status`, { status: "completed" });
    fetchTasks();
  };

  return (
    <>
      <Navbar />
      <div className="container">

        {role === "admin" && (
          <>
            <h2>Create Task</h2>

            <input
              placeholder="Title"
              onChange={e => setForm({ ...form, title: e.target.value })}
            />

            <input
              placeholder="Description"
              onChange={e => setForm({ ...form, description: e.target.value })}
            />

            <select onChange={e => setForm({ ...form, projectId: e.target.value })}>
              <option>Select Project</option>
              {projects.map(p => (
                <option key={p._id} value={p._id}>{p.name}</option>
              ))}
            </select>

            <select onChange={e => setForm({ ...form, assignedTo: e.target.value })}>
              <option>Select User</option>
              {users.map(u => (
                <option key={u._id} value={u._id}>{u.name}</option>
              ))}
            </select>

            <input
              type="date"
              onChange={e => setForm({ ...form, dueDate: e.target.value })}
            />

            <button onClick={createTask}>Create Task</button>
          </>
        )}

        <h2>Tasks</h2>

        {tasks.map(task => (
          <div className="card" key={task._id}>
            <h4>{task.title}</h4>
            <p>Status: {task.status}</p>

            {task.status !== "completed" && (
              <button onClick={() => updateStatus(task._id)}>
                Complete
              </button>
            )}
          </div>
        ))}
      </div>
    </>
  );
}