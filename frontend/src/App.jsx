import { useEffect, useState } from "react";
import "./App.css";
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  LogOut,
  Plus,
  RefreshCw,
  LockKeyhole,
  Sun,
  Moon,
} from "lucide-react";

import api from "./services/api";
import { useTheme } from "./context/ThemeContext";

function App() {
  const { theme, toggleTheme } = useTheme();
  const [token, setToken] = useState(
    localStorage.getItem("access_token")
  );

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [activeTab, setActiveTab] = useState("dashboard");
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [managerId, setManagerId] = useState("");
  const [message, setMessage] = useState("");

  const [showTaskForm, setShowTaskForm] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [selectedProject, setSelectedProject] = useState("");
  const [assignedMember, setAssignedMember] = useState("");
  const [taskPriority, setTaskPriority] = useState("MEDIUM");
  const [taskDueDate, setTaskDueDate] = useState("");
  const [taskMessage, setTaskMessage] = useState("");

  const [showMemberForm, setShowMemberForm] = useState(false);
  const [memberProjectId, setMemberProjectId] = useState("");
  const [memberUserId, setMemberUserId] = useState("");
  const [memberMessage, setMemberMessage] = useState("");

  async function login(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.post("/auth/login/", {
        username,
        password,
      });

      localStorage.setItem("access_token", response.data.access);
      localStorage.setItem("refresh_token", response.data.refresh);

      setToken(response.data.access);
      setPassword("");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Login failed. Check your username and password."
      );
    } finally {
      setLoading(false);
    }
  }

  async function loadDashboard() {
    try {
      const [projectResponse, taskResponse] = await Promise.all([
        api.get("/projects/"),
        api.get("/tasks/"),
      ]);

      setProjects(projectResponse.data.results || projectResponse.data);
      setTasks(taskResponse.data.results || taskResponse.data);
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
      } else {
        setError("Unable to load dashboard data.");
      }
    }
  }

  async function createProject(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const data = {
        name: projectName,
        description: projectDescription,
      };

      if (managerId.trim()) {
        data.manager = Number(managerId);
      }

      await api.post("/projects/", data);

      setMessage("Project created successfully!");
      setProjectName("");
      setProjectDescription("");
      setManagerId("");
      setShowProjectForm(false);

      await loadDashboard();
    } catch (err) {
      setError(
        JSON.stringify(
          err.response?.data || "Unable to create project."
        )
      );
    }
  }

  async function createTask(e) {
    e.preventDefault();
    setError("");
    setTaskMessage("");

    try {
      const data = {
        project: Number(selectedProject),
        title: taskTitle,
        description: taskDescription,
        assigned_to: Number(assignedMember),
        status: "TODO",
        priority: taskPriority,
        due_date: taskDueDate || null,
      };

      await api.post("/tasks/", data);

      setTaskMessage("Task created successfully!");
      setTaskTitle("");
      setTaskDescription("");
      setSelectedProject("");
      setAssignedMember("");
      setTaskPriority("MEDIUM");
      setTaskDueDate("");
      setShowTaskForm(false);

      await loadDashboard();
    } catch (err) {
      setError(
        JSON.stringify(
          err.response?.data || "Unable to create task."
        )
      );
    }
  }

  async function addProjectMember(e) {
    e.preventDefault();
    setError("");
    setMemberMessage("");

    try {
      await api.post(
        `/projects/${memberProjectId}/members/`,
        { user: Number(memberUserId) }
      );

      setMemberMessage("Member added successfully!");
      setMemberUserId("");
      setMemberProjectId("");
      setShowMemberForm(false);

      await loadDashboard();
    } catch (err) {
      setError(
        JSON.stringify(
          err.response?.data || "Unable to add member."
        )
      );
    }
  }

  async function updateTaskStatus(taskId, newStatus) {
    setError("");

    try {
      await api.patch(`/tasks/${taskId}/`, {
        status: newStatus,
      });

      await loadDashboard();
    } catch (err) {
      setError(
        JSON.stringify(
          err.response?.data || "Unable to update task status."
        )
      );
    }
  }


  function logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    setToken(null);
    setProjects([]);
    setTasks([]);
  }

  useEffect(() => {
    if (token) {
      loadDashboard();
    }
  }, [token]);

  if (!token) {
    return (
      <div className="login-page min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">

          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-white">
              <FolderKanban size={30} />
            </div>

            <h1 className="text-3xl font-bold text-slate-900">
              TaskFlow
            </h1>

            <p className="mt-2 text-slate-500">
              Sign in to manage your projects
            </p>
          </div>

          <form onSubmit={login} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-medium">
                Username
              </label>

              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Password
              </label>

              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              <LockKeyhole size={18} />
              {loading ? "Signing in..." : "Sign In"}
            </button>

          </form>

          <p className="mt-6 text-center text-xs text-slate-400">
            TaskFlow · Team Project Management Platform
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">

      <aside className="fixed left-0 top-0 hidden h-full w-64 bg-slate-950 p-6 text-white md:block">

        <h1 className="mb-10 text-2xl font-bold">
          TaskFlow
        </h1>

        <nav className="space-y-3">

          <button
            onClick={() => setActiveTab("dashboard")}
            className={`flex w-full items-center gap-3 rounded-lg p-3 ${
              activeTab === "dashboard"
                ? "bg-blue-600"
                : "hover:bg-slate-800"
            }`}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </button>

          <button
            onClick={() => setActiveTab("projects")}
            className={`flex w-full items-center gap-3 rounded-lg p-3 ${
              activeTab === "projects"
                ? "bg-blue-600"
                : "hover:bg-slate-800"
            }`}
          >
            <FolderKanban size={20} />
            Projects
          </button>

          <button
            onClick={() => setActiveTab("tasks")}
            className={`flex w-full items-center gap-3 rounded-lg p-3 ${
              activeTab === "tasks"
                ? "bg-blue-600"
                : "hover:bg-slate-800"
            }`}
          >
            <CheckSquare size={20} />
            Tasks
          </button>

        </nav>

        <button
          onClick={logout}
          className="absolute bottom-8 left-6 flex items-center gap-3 text-red-400 hover:text-red-300"
        >
          <LogOut size={20} />
          Logout
        </button>

      </aside>

      <main className="p-5 md:ml-64 md:p-10">

        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {activeTab === "dashboard"
                ? "Dashboard"
                : activeTab === "projects"
                ? "Projects"
                : "Tasks"}
            </h2>

            <p className="mt-1 text-slate-500">
              Welcome to your TaskFlow workspace.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="flex items-center gap-2 rounded-lg border px-4 py-2 transition-colors"
              style={{
                backgroundColor: "var(--bg-secondary)",
                color: "var(--text-primary)",
                borderColor: "var(--border)"
              }}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              {theme === "dark" ? "Light mode" : "Dark mode"}
            </button>

            <button
              onClick={loadDashboard}
              className="flex items-center gap-2 rounded-lg border px-4 py-2 transition-colors"
              style={{
                backgroundColor: "var(--bg-secondary)",
                color: "var(--text-primary)",
                borderColor: "var(--border)"
              }}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </header>

        {error && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-red-600">
            {error}
          </p>
        )}

        {activeTab === "dashboard" && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">

              <StatCard
                title="Total Projects"
                value={projects.length}
                icon={<FolderKanban />}
              />

              <StatCard
                title="Total Tasks"
                value={tasks.length}
                icon={<CheckSquare />}
              />

            </div>

            <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-bold">
                Recent Tasks
              </h3>

              <TaskTable tasks={tasks.slice(0, 5)} />
            </section>
          </>
        )}

        
        {activeTab === "projects" && (
          <section className="rounded-xl bg-white p-6 shadow-sm">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-bold">All Projects</h3>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    setShowMemberForm(!showMemberForm);
                    setError("");
                    setMemberMessage("");
                  }}
                  className="rounded-lg border border-blue-600 px-4 py-2 text-blue-600 hover:bg-blue-50"
                >
                  Add Team Member
                </button>

                <button
                  onClick={() => {
                    setShowProjectForm(!showProjectForm);
                    setError("");
                    setProjectMessage("");
                  }}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                  Create Project
                </button>
              </div>
            </div>

            {memberMessage && (
              <p className="mb-4 rounded-lg bg-green-50 p-3 text-green-700">
                {memberMessage}
              </p>
            )}

            {error && (
              <p className="mb-4 rounded-lg bg-red-50 p-3 text-red-600">
                {error}
              </p>
            )}

            {showMemberForm && (
              <form
                onSubmit={addProjectMember}
                className="mb-6 space-y-4 rounded-xl border p-5"
              >
                <h4 className="font-semibold">Add Member to Project</h4>

                <select
                  required
                  value={memberProjectId}
                  onChange={(e) => setMemberProjectId(e.target.value)}
                  className="w-full rounded-lg border p-3"
                >
                  <option value="">Select project</option>
                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name} (ID: {project.id})
                    </option>
                  ))}
                </select>

                <input
                  required
                  type="number"
                  min="1"
                  value={memberUserId}
                  onChange={(e) => setMemberUserId(e.target.value)}
                  placeholder="Member user ID (e.g. 2)"
                  className="w-full rounded-lg border p-3"
               />

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="rounded-lg bg-blue-600 px-5 py-2 text-white"
                  >
                    Add Member
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowMemberForm(false)}
                    className="rounded-lg border px-5 py-2"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {showProjectForm && (
              <form onSubmit={createProject} className="mb-6 space-y-4 rounded-xl border p-5">
                <h4 className="font-semibold">Create New Project</h4>
                <input
                  required
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="Project name"
                  className="w-full rounded-lg border p-3"
                />
                <textarea
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  placeholder="Project description"
                  rows="3"
                  className="w-full rounded-lg border p-3"
                />
                <div className="flex gap-3">
                  <button type="submit" className="rounded-lg bg-blue-600 px-5 py-2 text-white">
                    Save Project
                  </button>
                  <button type="button" onClick={() => setShowProjectForm(false)} className="rounded-lg border px-5 py-2">
                    Cancel
                  </button>
                </div>
              </form>
            )}

    <div className="grid gap-4 md:grid-cols-2">
      {projects.map((project) => (
        <div key={project.id} className="rounded-xl border p-5">
          <h4 className="font-bold">{project.name}</h4>
          <p className="mt-2 text-sm text-gray-600">
            {project.description || "No description"}
          </p>
          <p className="mt-3 text-sm text-gray-500">
            Project ID: {project.id}
          </p>
          <p className="text-sm text-gray-500">
            Manager: {project.manager_username || "N/A"}
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Members: {project.members?.length ?? 0}
          </p>
        </div>
      ))}
    </div>
  </section>
)}


        {activeTab === "tasks" && (
          <section className="rounded-xl bg-white p-6 shadow-sm">

            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-bold">All Tasks</h3>

              <button
                onClick={() => {
                  setShowTaskForm(!showTaskForm);
                  setError("");
                  setTaskMessage("");
                }}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                <Plus size={18} />
                Create Task
              </button>
            </div>

            {taskMessage && (
              <p className="mb-4 rounded-lg bg-green-50 p-3 text-green-700">
                {taskMessage}
              </p>
            )}

            {error && (
              <p className="mb-4 rounded-lg bg-red-50 p-3 text-red-600">
                {error}
              </p>
            )}

            {showTaskForm && (
              <form
                onSubmit={createTask}
                className="mb-8 space-y-4 rounded-xl border p-5"
              >
                <h4 className="font-semibold">Create New Task</h4>

                <input
                  required
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="Task title"
                  className="w-full rounded-lg border p-3"
                />

                <textarea
                  value={taskDescription}
                  onChange={(e) => setTaskDescription(e.target.value)}
                  placeholder="Task description"
                  rows="3"
                  className="w-full rounded-lg border p-3"
                />

                <select
                  required
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="w-full rounded-lg border p-3"
                >
                  <option value="">Select project</option>

                  {projects.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name} (ID: {project.id})
                    </option>
                  ))}
                </select>

                <input
                  required
                  type="number"
                  min="1"
                  value={assignedMember}
                  onChange={(e) => setAssignedMember(e.target.value)}
                  placeholder="Member user ID"
                  className="w-full rounded-lg border p-3"
                />

                <select
                  value={taskPriority}
                  onChange={(e) => setTaskPriority(e.target.value)}
                  className="w-full rounded-lg border p-3"
                >
                  <option value="LOW">Low Priority</option>
                  <option value="MEDIUM">Medium Priority</option>
                  <option value="HIGH">High Priority</option>
                </select>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Due Date
                  </label>

                  <input
                    type="date"
                    value={taskDueDate}
                    onChange={(e) => setTaskDueDate(e.target.value)}
                    className="w-full rounded-lg border p-3"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                  >
                    Save Task
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowTaskForm(false)}
                    className="rounded-lg border px-5 py-2"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <TaskTable
              tasks={tasks}
              onStatusChange={updateTaskStatus}
              editable={true}
            />

          </section>
        )}

      </main>
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white p-6 shadow-sm">
      <div>
        <p className="text-sm text-slate-500">{title}</p>
        <p className="mt-2 text-3xl font-bold">{value}</p>
      </div>

      <div className="rounded-xl bg-blue-50 p-4 text-blue-600">
        {icon}
      </div>
    </div>
  );
}



function TaskTable({ tasks, onStatusChange, editable = false }) {
  if (tasks.length === 0) {
    return <p className="text-slate-500">No tasks found.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b text-slate-500">
          <tr>
            <th className="p-3">Task</th>
            <th className="p-3">Assigned To</th>
            <th className="p-3">Priority</th>
            <th className="p-3">Status</th>
            <th className="p-3">Due Date</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <tr key={task.id} className="border-b last:border-0">
              <td className="p-3 font-medium">{task.title}</td>
              <td className="p-3">{task.assigned_to_username}</td>
              <td className="p-3">{task.priority}</td>

              <td className="p-3">
                {editable ? (
                  <select
                    value={task.status}
                    onChange={(e) =>
                      onStatusChange(task.id, e.target.value)
                    }
                    className="rounded-lg border border-slate-300 bg-white p-2"
                  >
                    <option value="TODO">To Do</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="COMPLETED">Completed</option>
                  </select>
                ) : (
                  <span>{task.status}</span>
                )}
              </td>

              <td className="p-3">{task.due_date || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard'

export default App;


