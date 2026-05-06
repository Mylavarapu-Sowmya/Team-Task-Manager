import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import { getRole } from "../utils/auth";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [selectedUser, setSelectedUser] = useState("");

  const role = getRole();

  useEffect(() => {
    fetchProjects();
    fetchUsers();
  }, []);

  const fetchProjects = async () => {
    const res = await API.get("/projects");
    setProjects(res.data);
  };

  const fetchUsers = async () => {
    const res = await API.get("/users");
    setUsers(res.data);
  };

  const createProject = async () => {
    if (!name) return alert("Project name required");

    const res = await API.post("/projects", { name });
    setProjects([...projects, res.data]);
  };

  const addMember = async (projectId) => {
    if (!selectedUser) return alert("Select user");

    await API.put(`/projects/${projectId}/add-member`, {
      userId: selectedUser
    });

    alert("Member added");
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Projects</h2>

        {role === "admin" && (
          <>
            <input
              placeholder="Project name"
              onChange={e => setName(e.target.value)}
            />
            <button onClick={createProject}>Create Project</button>
          </>
        )}

        {projects.map(p => (
          <div className="card" key={p._id}>
            <h4>{p.name}</h4>

            {role === "admin" && (
              <>
                <select onChange={e => setSelectedUser(e.target.value)}>
                  <option>Select User</option>
                  {users.map(u => (
                    <option key={u._id} value={u._id}>{u.name}</option>
                  ))}
                </select>

                <button onClick={() => addMember(p._id)}>
                  Add Member
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </>
  );
}