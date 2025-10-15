import React, { useEffect, useState } from "react";
import { FaPlus, FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import CalendarView from "../components/CalendarView";
import StreakDisplay from "../components/StreakDisplay";
import { addTask, toggleTask, deleteTask } from "../utils/api";

const categories = ["Work", "Study", "Personal", "Others"];

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({
    category: "",
    status: "",
    priority: "",
  });
  const [showCalendar, setShowCalendar] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("Low");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const username = localStorage.getItem("username");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
    fetchTasks();
  }, [filters, navigate]);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams();
      if (filters.category) query.append("category", filters.category);
      if (filters.status) query.append("status", filters.status);
      if (filters.priority) query.append("priority", filters.priority);

      const token = localStorage.getItem("token");
      const res = await fetch(
        `http://localhost:5000/api/tasks?${query.toString()}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const data = await res.json();
      if (Array.isArray(data)) {
        setTasks(data);
      } else {
        setTasks([]);
        console.warn("Fetched tasks data is not an array", data);
      }
    } catch (err) {
      console.error("Failed to fetch tasks", err);
      setTasks([]);
    }
    setLoading(false);
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const task = { title, description, dueDate, category, priority };
      const res = await addTask(task);
      if (res && res._id) {
        setTasks([res, ...tasks]);
        setTitle("");
        setDescription("");
        setDueDate("");
        setCategory("");
        setPriority("Low");
      }
    } catch (err) {
      console.error("Failed to add task", err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Failed to delete task", err);
    }
  };

  const handleToggleTask = async (id) => {
    try {
      await toggleTask(id);
      setTasks(
        tasks.map((t) => (t._id === id ? { ...t, completed: !t.completed } : t))
      );
    } catch (err) {
      console.error("Failed to toggle task", err);
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-grow p-6 bg-gray-50 min-h-screen">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-indigo-700">
            Welcome, {username}
          </h1>
          <button
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded"
            onClick={() => setShowCalendar(!showCalendar)}
          >
            {showCalendar ? "List View" : "Calendar View"}
          </button>
        </header>

        <StreakDisplay />

        <form
          onSubmit={handleAddTask}
          className="mb-8 p-6 bg-white shadow rounded-lg max-w-4xl mx-auto"
        >
          <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Title *"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="md:col-span-3 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
              required
            />
            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="md:col-span-3 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
              rows="3"
            />
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="Low">Low Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="High">High Priority</option>
            </select>
          </div>
          <button
            type="submit"
            className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
          >
            <FaPlus className="inline mr-2" /> Add Task
          </button>
        </form>

        <div className="mb-6 max-w-4xl mx-auto flex flex-wrap gap-4">
          <select
            value={filters.category}
            onChange={(e) =>
              setFilters({ ...filters, category: e.target.value })
            }
            className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            value={filters.priority}
            onChange={(e) =>
              setFilters({ ...filters, priority: e.target.value })
            }
            className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option value="">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        {loading ? (
          <p className="text-center text-gray-600">Loading...</p>
        ) : showCalendar ? (
          <CalendarView />
        ) : tasks.length === 0 ? (
          <p className="text-center text-gray-600">No tasks found</p>
        ) : (
          <div className="max-w-4xl mx-auto space-y-4">
            {tasks.map((task) => (
              <div
                key={task._id}
                className={`p-4 rounded shadow bg-white flex justify-between items-center transition-opacity duration-200 ${
                  task.completed ? "opacity-50" : "opacity-100"
                }`}
              >
                <div
                  className="flex items-center gap-4 cursor-pointer"
                  onClick={() => handleToggleTask(task._id)}
                >
                  <span
                    className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                      task.priority === "High"
                        ? "bg-priority-high text-white"
                        : task.priority === "Medium"
                        ? "bg-priority-medium text-white"
                        : "bg-priority-low text-white"
                    }`}
                  >
                    {task.priority}
                  </span>

                  <div>
                    <p
                      className={`font-semibold text-lg ${
                        task.completed ? "line-through" : ""
                      }`}
                    >
                      {task.title}
                    </p>
                    {task.description && (
                      <p className="text-gray-600">{task.description}</p>
                    )}
                    {task.dueDate && (
                      <p className="text-sm text-gray-500">
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </p>
                    )}
                    {task.category && (
                      <p className="text-indigo-600 text-sm font-semibold">
                        {task.category}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  className="text-red-600 hover:text-red-800"
                  onClick={() => handleDeleteTask(task._id)}
                  title="Delete"
                >
                  <FaTrash size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
