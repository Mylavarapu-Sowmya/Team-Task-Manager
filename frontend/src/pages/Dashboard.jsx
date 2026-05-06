import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    API.get("/tasks").then(res => setTasks(res.data));
  }, []);

  const completed = tasks.filter(t => t.status === "completed").length;
  const pending = tasks.length - completed;

  const overdue = tasks.filter(
    t => new Date(t.dueDate) < new Date() && t.status !== "completed"
  ).length;

  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Dashboard</h2>

        <div className="card">Total Tasks: {tasks.length}</div>
        <div className="card">Completed: {completed}</div>
        <div className="card">Pending: {pending}</div>
        <div className="card">Overdue: {overdue}</div>
      </div>
    </>
  );
}