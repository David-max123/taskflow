import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ListTodo,
  Plus,
  Search,
  SlidersHorizontal,
} from "lucide-react";

import TaskCard from "./TaskCard";
import TaskModal from "./TaskModal";

function Tasks({ taskList, setTaskList, theme }) {
  const [showAllTasks, setShowAllTasks] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const isDark = theme === "dark";

  const filteredTasks = taskList.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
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
  };

  const handleCreateTask = (newTask) => {
    const taskWithId = {
      ...newTask,
      id: Date.now(),
    };

    setTaskList((currentTasks) => [...currentTasks, taskWithId]);

    setIsTaskModalOpen(false);
  };

  const handleUpdateTask = (updatedTask) => {
    setTaskList((currentTasks) =>
      currentTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task,
      ),
    );

    setEditingTask(null);
    setIsTaskModalOpen(false);
  };

  return (
    <main
      className={`flex-1 p-6 lg:p-8 ${
        isDark ? "bg-slate-950" : "bg-[#f4f8fc]"
      }`}
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <p
            className={`mb-1 text-sm font-semibold ${
              isDark ? "text-blue-400" : "text-blue-600"
            }`}
          >
            Workspace
          </p>

          <h2
            className={`text-3xl font-extrabold tracking-tight ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            Tasks
          </h2>

          <p
            className={`mt-2 text-sm font-medium ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            View, manage, and organize all your team's tasks.
          </p>
        </div>

        {/* Task Controls */}
        <div
          className={`rounded-2xl border p-5 shadow-sm ${
            isDark
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200/80 bg-white"
          }`}
        >
          <div className="mb-4 flex items-center gap-2">
            <div
              className={`rounded-lg p-2 ${
                isDark
                  ? "bg-blue-500/10 text-blue-400"
                  : "bg-blue-50 text-blue-600"
              }`}
            >
              <SlidersHorizontal size={17} strokeWidth={2} />
            </div>

            <div>
              <h3
                className={`text-sm font-bold ${
                  isDark ? "text-slate-100" : "text-slate-900"
                }`}
              >
                Find and filter tasks
              </h3>

              <p
                className={`text-xs font-medium ${
                  isDark ? "text-slate-500" : "text-slate-400"
                }`}
              >
                Narrow down your task list.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row">
            {/* Search */}
            <div className="relative flex-1">
              <Search
                size={17}
                strokeWidth={2}
                className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 ${
                  isDark ? "text-slate-500" : "text-slate-400"
                }`}
              />

              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full rounded-xl border py-2.5 pl-10 pr-4 text-sm font-medium outline-none transition-all duration-200 ${
                  isDark
                    ? "border-slate-700 bg-slate-950 text-slate-200 placeholder:text-slate-600 focus:border-blue-500 focus:bg-slate-900 focus:ring-4 focus:ring-blue-500/10"
                    : "border-slate-200 bg-slate-50 text-slate-700 placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
                }`}
              />
            </div>

            {/* Status Filter */}
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className={`w-full appearance-none rounded-xl border px-4 py-2.5 pr-10 text-sm font-medium outline-none transition-all duration-200 lg:w-44 ${
                  isDark
                    ? "border-slate-700 bg-slate-950 text-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    : "border-slate-200 bg-slate-50 text-slate-600 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
                }`}
              >
                <option>All</option>
                <option>To Do</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>

              <ChevronDown
                size={16}
                className={`pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 ${
                  isDark ? "text-slate-500" : "text-slate-400"
                }`}
              />
            </div>

            {/* Priority Filter */}
            <div className="relative">
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className={`w-full appearance-none rounded-xl border px-4 py-2.5 pr-10 text-sm font-medium outline-none transition-all duration-200 lg:w-48 ${
                  isDark
                    ? "border-slate-700 bg-slate-950 text-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    : "border-slate-200 bg-slate-50 text-slate-600 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
                }`}
              >
                <option>All</option>
                <option>Low priority</option>
                <option>Medium priority</option>
                <option>High priority</option>
              </select>

              <ChevronDown
                size={16}
                className={`pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 ${
                  isDark ? "text-slate-500" : "text-slate-400"
                }`}
              />
            </div>
          </div>
        </div>

        {/* Tasks List */}
        <div
          className={`mt-6 overflow-hidden rounded-2xl border shadow-sm ${
            isDark
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200/80 bg-white"
          }`}
        >
          {/* List Header */}
          <div
            className={`flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-center sm:justify-between ${
              isDark ? "border-slate-800" : "border-slate-100"
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`rounded-xl p-2.5 ${
                  isDark
                    ? "bg-blue-500/10 text-blue-400"
                    : "bg-blue-50 text-blue-600"
                }`}
              >
                <ListTodo size={20} strokeWidth={2} />
              </div>

              <div>
                <h3
                  className={`font-bold tracking-tight ${
                    isDark ? "text-slate-100" : "text-slate-900"
                  }`}
                >
                  All Tasks
                </h3>

                <p
                  className={`mt-1 text-sm font-medium ${
                    isDark ? "text-slate-500" : "text-slate-500"
                  }`}
                >
                  {filteredTasks.length}{" "}
                  {filteredTasks.length === 1 ? "task" : "tasks"} found.
                </p>
              </div>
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

          {/* Task Items */}
          <div className="space-y-3 p-5">
            {filteredTasks.length > 0 ? (
              filteredTasks
                .slice(0, showAllTasks ? filteredTasks.length : 6)
                .map((task) => (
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
                className={`rounded-xl border border-dashed px-6 py-10 text-center ${
                  isDark
                    ? "border-slate-700 bg-slate-950/50"
                    : "border-slate-300 bg-slate-50/50"
                }`}
              >
                <Search
                  size={25}
                  className={`mx-auto ${
                    isDark ? "text-slate-600" : "text-slate-400"
                  }`}
                  strokeWidth={1.8}
                />

                <p
                  className={`mt-3 text-sm font-semibold ${
                    isDark ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  No tasks found
                </p>

                <p
                  className={`mt-1 text-xs font-medium ${
                    isDark ? "text-slate-600" : "text-slate-400"
                  }`}
                >
                  Try changing your search or filters.
                </p>
              </div>
            )}
          </div>

          {/* Show More */}
          {filteredTasks.length > 6 && (
            <div
              className={`border-t p-5 ${
                isDark ? "border-slate-800" : "border-slate-100"
              }`}
            >
              <button
                onClick={() => setShowAllTasks(!showAllTasks)}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  isDark
                    ? "border-slate-700 text-blue-400 hover:border-blue-500/30 hover:bg-blue-500/10"
                    : "border-slate-200 text-blue-600 hover:border-blue-100 hover:bg-blue-50"
                }`}
              >
                {showAllTasks ? (
                  <>
                    Show fewer tasks
                    <ChevronUp size={16} strokeWidth={2} />
                  </>
                ) : (
                  <>
                    See more tasks
                    <ChevronDown size={16} strokeWidth={2} />
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Small summary */}
        <div
          className={`mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium ${
            isDark ? "text-slate-600" : "text-slate-400"
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <ListTodo size={14} />
            {taskList.length} total tasks
          </span>

          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 size={14} />
            {taskList.filter((task) => task.status === "Completed").length}{" "}
            completed
          </span>
        </div>
      </div>

      {/* Task Modal */}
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

export default Tasks;
