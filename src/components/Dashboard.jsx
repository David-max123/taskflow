import { useRef, useState } from "react";
import {
  Plus,
  FolderKanban,
  CheckCircle2,
  Clock3,
  AlertCircle,
} from "lucide-react";
import { projects } from "../data/projects";
import TaskCard from "./TaskCard";
import TaskModal from "./TaskModal";

const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) {
    return "Good morning.";
  }

  if (hour < 18) {
    return "Good afternoon.";
  }

  return "Good evening.";
};

function Dashboard({ taskList, setTaskList, memberList, onNavigate, theme }) {
  const isDark = theme === "dark";

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [notification, setNotification] = useState("");
  const notificationTimer = useRef(null);

  const showNotification = (message) => {
    setNotification(message);

    if (notificationTimer.current) {
      clearTimeout(notificationTimer.current);
    }

    notificationTimer.current = setTimeout(() => {
      setNotification("");
    }, 3000);
  };

  const handleCreateTask = (newTask) => {
    const taskWithId = {
      ...newTask,
      id: Date.now(),
    };

    setTaskList((currentTasks) => [...currentTasks, taskWithId]);

    setIsTaskModalOpen(false);
    showNotification("Task created successfully.");
  };

  const handleDeleteTask = (taskId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?",
    );

    if (!confirmed) {
      return;
    }

    setTaskList((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );

    showNotification("Task deleted successfully.");
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleUpdateTask = (updatedTask) => {
    setTaskList((currentTasks) =>
      currentTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task,
      ),
    );

    setEditingTask(null);
    setIsTaskModalOpen(false);

    showNotification("Task updated successfully.");
  };

  const todoTasks = taskList.filter((task) => task.status === "To Do");

  const inProgressTasks = taskList.filter(
    (task) => task.status === "In Progress",
  );

  const completedTasks = taskList.filter((task) => task.status === "Completed");

  const upcomingTasks = taskList.filter((task) => {
    if (!task.dueDate || task.status === "Completed") {
      return false;
    }

    const today = new Date();
    const dueDate = new Date(`${task.dueDate}T00:00:00`);

    today.setHours(0, 0, 0, 0);

    return dueDate >= today;
  });

  const getRemainingTaskCount = (projectName) => {
    return taskList.filter(
      (task) => task.project === projectName && task.status !== "Completed",
    ).length;
  };

  const recentProjects = projects.slice(0, 4);

  return (
    <main
      className={`flex-1 p-6 transition-colors duration-300 lg:p-8 ${
        isDark ? "bg-[#070d18]" : "bg-[#f4f8fc]"
      }`}
    >
      {notification && (
        <div
          className={`fixed right-6 top-6 z-50 rounded-xl border px-4 py-3 text-sm font-semibold shadow-lg ${
            isDark
              ? "border-emerald-900/60 bg-emerald-950/80 text-emerald-300"
              : "border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          ✓ {notification}
        </div>
      )}

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div
          className={`mb-8 rounded-2xl border p-6 transition-colors duration-300 ${
            isDark
              ? "border-slate-800 bg-[#0d1626]"
              : "border-slate-200/80 bg-white"
          }`}
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p
                className={`mb-2 text-xs font-bold uppercase tracking-[0.16em] ${
                  isDark ? "text-blue-400" : "text-blue-600"
                }`}
              >
                Workspace overview
              </p>

              <h2
                className={`text-3xl font-extrabold tracking-tight ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                {getGreeting()}
              </h2>

              <p
                className={`mt-2 max-w-xl text-sm font-medium ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Here's what's happening across your workspace.
              </p>
            </div>

            <div
              className={`inline-flex w-fit items-center rounded-xl border px-3.5 py-2 text-sm font-semibold ${
                isDark
                  ? "border-slate-700 bg-slate-900 text-slate-300"
                  : "border-slate-200 bg-slate-50 text-slate-600"
              }`}
            >
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {/* Total Projects */}
          <div
            className={`group relative overflow-hidden rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 ${
              isDark
                ? "border-slate-800 bg-[#0d1626] hover:border-blue-800 hover:shadow-black/20"
                : "border-slate-200/80 bg-white hover:border-blue-200 hover:shadow-md"
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p
                  className={`text-xs font-bold uppercase tracking-wide ${
                    isDark ? "text-slate-500" : "text-slate-400"
                  }`}
                >
                  Total Projects
                </p>

                <p
                  className={`mt-3 text-3xl font-extrabold tracking-tight ${
                    isDark ? "text-white" : "text-slate-950"
                  }`}
                >
                  {projects.length}
                </p>

                <p
                  className={`mt-1 text-xs font-medium ${
                    isDark ? "text-slate-500" : "text-slate-400"
                  }`}
                >
                  Across your workspace
                </p>
              </div>

              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                  isDark
                    ? "bg-blue-500/10 text-blue-400"
                    : "bg-blue-50 text-blue-600"
                }`}
              >
                <FolderKanban size={19} strokeWidth={2} />
              </div>
            </div>

            <div
              className={`absolute bottom-0 left-0 h-0.5 w-full ${
                isDark ? "bg-blue-500/50" : "bg-blue-500/30"
              }`}
            />
          </div>

          {/* Active Tasks */}
          <div
            className={`group relative overflow-hidden rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 ${
              isDark
                ? "border-slate-800 bg-[#0d1626] hover:border-blue-800 hover:shadow-black/20"
                : "border-slate-200/80 bg-white hover:border-blue-200 hover:shadow-md"
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p
                  className={`text-xs font-bold uppercase tracking-wide ${
                    isDark ? "text-slate-500" : "text-slate-400"
                  }`}
                >
                  Active Tasks
                </p>

                <p
                  className={`mt-3 text-3xl font-extrabold tracking-tight ${
                    isDark ? "text-white" : "text-slate-950"
                  }`}
                >
                  {todoTasks.length + inProgressTasks.length}
                </p>

                <p
                  className={`mt-1 text-xs font-medium ${
                    isDark ? "text-slate-500" : "text-slate-400"
                  }`}
                >
                  To do & in progress
                </p>
              </div>

              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                  isDark
                    ? "bg-blue-500/10 text-blue-400"
                    : "bg-blue-50 text-blue-600"
                }`}
              >
                <Clock3 size={19} strokeWidth={2} />
              </div>
            </div>

            <div
              className={`absolute bottom-0 left-0 h-0.5 w-full ${
                isDark ? "bg-blue-500/50" : "bg-blue-500/30"
              }`}
            />
          </div>

          {/* Completed */}
          <div
            className={`group relative overflow-hidden rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 ${
              isDark
                ? "border-slate-800 bg-[#0d1626] hover:border-emerald-800 hover:shadow-black/20"
                : "border-slate-200/80 bg-white hover:border-emerald-200 hover:shadow-md"
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p
                  className={`text-xs font-bold uppercase tracking-wide ${
                    isDark ? "text-slate-500" : "text-slate-400"
                  }`}
                >
                  Completed
                </p>

                <p
                  className={`mt-3 text-3xl font-extrabold tracking-tight ${
                    isDark ? "text-white" : "text-slate-950"
                  }`}
                >
                  {completedTasks.length}
                </p>

                <p
                  className={`mt-1 text-xs font-medium ${
                    isDark ? "text-slate-500" : "text-slate-400"
                  }`}
                >
                  Finished tasks
                </p>
              </div>

              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                  isDark
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "bg-emerald-50 text-emerald-600"
                }`}
              >
                <CheckCircle2 size={19} strokeWidth={2} />
              </div>
            </div>

            <div
              className={`absolute bottom-0 left-0 h-0.5 w-full ${
                isDark ? "bg-emerald-500/50" : "bg-emerald-500/30"
              }`}
            />
          </div>

          {/* Team Members */}
          <div
            className={`group relative overflow-hidden rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 ${
              isDark
                ? "border-slate-800 bg-[#0d1626] hover:border-sky-800 hover:shadow-black/20"
                : "border-slate-200/80 bg-white hover:border-sky-200 hover:shadow-md"
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p
                  className={`text-xs font-bold uppercase tracking-wide ${
                    isDark ? "text-slate-500" : "text-slate-400"
                  }`}
                >
                  Team Members
                </p>

                <p
                  className={`mt-3 text-3xl font-extrabold tracking-tight ${
                    isDark ? "text-white" : "text-slate-950"
                  }`}
                >
                  {memberList.length}
                </p>

                <p
                  className={`mt-1 text-xs font-medium ${
                    isDark ? "text-slate-500" : "text-slate-400"
                  }`}
                >
                  People in your workspace
                </p>
              </div>

              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                  isDark
                    ? "bg-sky-500/10 text-sky-400"
                    : "bg-sky-50 text-sky-600"
                }`}
              >
                <span className="text-base">👥</span>
              </div>
            </div>

            <div
              className={`absolute bottom-0 left-0 h-0.5 w-full ${
                isDark ? "bg-sky-500/50" : "bg-sky-500/30"
              }`}
            />
          </div>
        </div>

        {/* Recent Projects */}
        <div
          className={`mt-8 overflow-hidden rounded-2xl border shadow-sm transition-colors duration-300 ${
            isDark
              ? "border-slate-800 bg-[#0d1626]"
              : "border-slate-200/80 bg-white"
          }`}
        >
          {/* Section Header */}
          <div
            className={`flex flex-col gap-4 border-b p-6 sm:flex-row sm:items-center sm:justify-between ${
              isDark ? "border-slate-800" : "border-slate-100"
            }`}
          >
            <div>
              <div className="flex items-center gap-2">
                <h3
                  className={`text-lg font-bold tracking-tight ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  Recent Projects
                </h3>

                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    isDark
                      ? "bg-slate-800 text-slate-400"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {recentProjects.length}
                </span>
              </div>

              <p
                className={`mt-1 text-sm font-medium ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Keep track of your team's latest work.
              </p>
            </div>

            <button
              onClick={() => onNavigate("Projects")}
              className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200 ${
                isDark
                  ? "text-blue-400 hover:text-blue-300"
                  : "text-blue-600 hover:text-blue-700"
              }`}
            >
              View all
              <span aria-hidden="true">→</span>
            </button>
          </div>

          {/* Project List */}
          <div
            className={`divide-y ${
              isDark ? "divide-slate-800" : "divide-slate-100"
            }`}
          >
            {recentProjects.map((project) => {
              const remainingTasks = getRemainingTaskCount(project.name);

              return (
                <div
                  key={project.id}
                  className={`group flex flex-col gap-4 p-5 transition-colors duration-200 sm:flex-row sm:items-center sm:justify-between ${
                    isDark ? "hover:bg-slate-800/30" : "hover:bg-slate-50/70"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-4">
                    {/* Project Icon */}
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
                        isDark
                          ? "bg-blue-500/10 text-blue-400"
                          : "bg-blue-50 text-blue-600"
                      }`}
                    >
                      <FolderKanban size={18} strokeWidth={2} />
                    </div>

                    {/* Project Info */}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p
                          className={`truncate font-semibold ${
                            isDark ? "text-slate-100" : "text-slate-900"
                          }`}
                        >
                          {project.name}
                        </p>

                        <span
                          className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                            isDark
                              ? "bg-blue-500/10 text-blue-300"
                              : "bg-blue-50 text-blue-700"
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>

                      <p
                        className={`mt-1 text-sm font-medium ${
                          isDark ? "text-slate-500" : "text-slate-500"
                        }`}
                      >
                        {remainingTasks}{" "}
                        {remainingTasks === 1 ? "task" : "tasks"} remaining
                      </p>
                    </div>
                  </div>

                  {/* Project Activity */}
                  <div
                    className={`flex items-center gap-2 text-xs font-semibold ${
                      isDark ? "text-slate-500" : "text-slate-400"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        remainingTasks === 0
                          ? "bg-emerald-500"
                          : isDark
                            ? "bg-blue-400"
                            : "bg-blue-500"
                      }`}
                    />

                    {remainingTasks === 0 ? "Complete" : "Active"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Task Overview */}
        <div className="mt-10">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h3
                  className={`text-lg font-bold tracking-tight ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  Task Overview
                </h3>

                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    isDark
                      ? "bg-slate-800 text-slate-400"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {taskList.length}
                </span>
              </div>

              <p
                className={`mt-1 text-sm font-medium ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                See what your team is working on at a glance.
              </p>
            </div>

            <button
              onClick={() => {
                setEditingTask(null);
                setIsTaskModalOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
            >
              <Plus size={17} strokeWidth={2.5} />
              New Task
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {/* To Do */}
            <div
              className={`rounded-2xl border p-5 shadow-sm ${
                isDark
                  ? "border-slate-800 bg-[#0d1626]"
                  : "border-slate-200/80 bg-slate-50/70"
              }`}
            >
              <div className="mb-5 flex items-center justify-between">
                <h4
                  className={`flex items-center gap-2 font-bold tracking-tight ${
                    isDark ? "text-slate-100" : "text-slate-900"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isDark ? "bg-slate-400" : "bg-slate-400"
                    }`}
                  />
                  To Do
                </h4>

                <span
                  className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                    isDark
                      ? "border-slate-700 bg-slate-900 text-slate-400"
                      : "border-slate-200 bg-white text-slate-500"
                  }`}
                >
                  {todoTasks.length}
                </span>
              </div>

              <div className="space-y-3">
                {todoTasks.length > 0 ? (
                  todoTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onEdit={handleEditTask}
                      onDelete={handleDeleteTask}
                      theme={theme}
                    />
                  ))
                ) : (
                  <div
                    className={`rounded-xl border border-dashed p-6 text-center ${
                      isDark
                        ? "border-slate-700 bg-slate-900/30"
                        : "border-slate-300"
                    }`}
                  >
                    <p
                      className={`text-sm font-medium ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      No tasks to do
                    </p>

                    <p
                      className={`mt-1 text-xs ${
                        isDark ? "text-slate-500" : "text-slate-400"
                      }`}
                    >
                      You're all caught up.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* In Progress */}
            <div
              className={`rounded-2xl border p-5 ${
                isDark
                  ? "border-blue-900/60 bg-blue-950/20"
                  : "border-blue-100 bg-blue-50/50"
              }`}
            >
              <div className="mb-5 flex items-center justify-between">
                <h4
                  className={`flex items-center gap-2 font-bold tracking-tight ${
                    isDark ? "text-slate-100" : "text-slate-900"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-blue-500" />
                  In Progress
                </h4>

                <span
                  className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                    isDark
                      ? "border-blue-900/60 bg-slate-900 text-blue-300"
                      : "border-blue-100 bg-white text-blue-700"
                  }`}
                >
                  {inProgressTasks.length}
                </span>
              </div>

              <div className="space-y-3">
                {inProgressTasks.length > 0 ? (
                  inProgressTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onEdit={handleEditTask}
                      onDelete={handleDeleteTask}
                      theme={theme}
                    />
                  ))
                ) : (
                  <div
                    className={`rounded-xl border border-dashed p-6 text-center ${
                      isDark
                        ? "border-blue-900/60 bg-slate-900/20"
                        : "border-slate-300"
                    }`}
                  >
                    <p
                      className={`text-sm font-medium ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      No tasks in progress
                    </p>

                    <p
                      className={`mt-1 text-xs ${
                        isDark ? "text-slate-500" : "text-slate-400"
                      }`}
                    >
                      Nothing is currently in progress.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Completed */}
            <div
              className={`rounded-2xl border p-5 ${
                isDark
                  ? "border-emerald-900/60 bg-emerald-950/20"
                  : "border-emerald-100 bg-emerald-50/50"
              }`}
            >
              <div className="mb-5 flex items-center justify-between">
                <h4
                  className={`flex items-center gap-2 font-bold tracking-tight ${
                    isDark ? "text-slate-100" : "text-slate-900"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Completed
                </h4>

                <span
                  className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                    isDark
                      ? "border-emerald-900/60 bg-slate-900 text-emerald-300"
                      : "border-emerald-100 bg-white text-emerald-700"
                  }`}
                >
                  {completedTasks.length}
                </span>
              </div>

              <div className="space-y-3">
                {completedTasks.length > 0 ? (
                  completedTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onEdit={handleEditTask}
                      onDelete={handleDeleteTask}
                      theme={theme}
                    />
                  ))
                ) : (
                  <div
                    className={`rounded-xl border border-dashed p-6 text-center ${
                      isDark
                        ? "border-emerald-900/60 bg-slate-900/20"
                        : "border-slate-300"
                    }`}
                  >
                    <p
                      className={`text-sm font-medium ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      No completed tasks yet
                    </p>

                    <p
                      className={`mt-1 text-xs ${
                        isDark ? "text-slate-500" : "text-slate-400"
                      }`}
                    >
                      Finished tasks will appear here.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="mt-10">
          <div
            className={`mb-6 rounded-2xl border p-6 ${
              isDark
                ? "border-slate-800 bg-[#0d1626]"
                : "border-slate-200/80 bg-white"
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  isDark
                    ? "bg-blue-500/10 text-blue-400"
                    : "bg-blue-50 text-blue-600"
                }`}
              >
                <Clock3 size={19} strokeWidth={2} />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3
                    className={`text-lg font-bold tracking-tight ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    Upcoming Tasks
                  </h3>

                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      isDark
                        ? "bg-slate-800 text-slate-400"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {upcomingTasks.length}
                  </span>
                </div>

                <p
                  className={`mt-1 text-sm font-medium ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Stay on top of your team's next priorities.
                </p>
              </div>
            </div>
          </div>

          {upcomingTasks.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {upcomingTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTask}
                  theme={theme}
                />
              ))}
            </div>
          ) : (
            <div
              className={`rounded-2xl border border-dashed p-8 text-center ${
                isDark
                  ? "border-slate-700 bg-slate-900/30"
                  : "border-slate-300 bg-slate-50/50"
              }`}
            >
              <Clock3
                size={24}
                strokeWidth={1.8}
                className={`mx-auto ${
                  isDark ? "text-slate-600" : "text-slate-400"
                }`}
              />

              <p
                className={`mt-3 text-sm font-semibold ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                No upcoming tasks
              </p>

              <p
                className={`mt-1 text-xs font-medium ${
                  isDark ? "text-slate-500" : "text-slate-400"
                }`}
              >
                You're all caught up for now.
              </p>
            </div>
          )}
        </div>
      </div>

      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => {
          setIsTaskModalOpen(false);
          setEditingTask(null);
        }}
        onCreate={handleCreateTask}
        onUpdate={handleUpdateTask}
        task={editingTask}
        theme={theme}
      />
    </main>
  );
}

export default Dashboard;
