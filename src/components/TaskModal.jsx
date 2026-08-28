import { useEffect, useState } from "react";
import { CalendarDays, Flag, FolderKanban, ListTodo, X } from "lucide-react";
import { projects } from "../data/projects";

function TaskModal({ isOpen, onClose, onCreate, onUpdate, task, theme }) {
  const isDark = theme === "dark";

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    project: projects[0]?.name || "",
    status: "To Do",
    priority: "Medium priority",
    dueDate: "",
  });

  useEffect(() => {
    setError("");
    setIsSubmitting(false);

    if (task) {
      setFormData({
        title: task.title,
        project: task.project,
        status: task.status,
        priority: task.priority,
        dueDate: task.dueDate,
      });
    } else {
      setFormData({
        title: "",
        project: projects[0]?.name || "",
        status: "To Do",
        priority: "Medium priority",
        dueDate: "",
      });
    }
  }, [task, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 backdrop-blur-sm ${
          isDark ? "bg-black/60" : "bg-slate-950/40"
        }`}
      />

      {/* Modal */}
      <div
        className={`relative w-full max-w-lg overflow-hidden rounded-2xl border shadow-2xl ${
          isDark
            ? "border-slate-800 bg-[#0f172a] shadow-black/40"
            : "border-slate-200 bg-white"
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-start justify-between border-b px-6 py-5 ${
            isDark ? "border-slate-800" : "border-slate-100"
          }`}
        >
          <div>
            <h2
              className={`text-xl font-bold tracking-tight ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              {task ? "Edit Task" : "Create New Task"}
            </h2>

            <p
              className={`mt-1 text-sm font-medium ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              {task
                ? "Update the details of this task."
                : "Add a new task to your workspace."}
            </p>
          </div>

          <button
            onClick={onClose}
            className={`rounded-lg p-2 transition-all duration-200 ${
              isDark
                ? "text-slate-500 hover:bg-slate-800 hover:text-slate-200"
                : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            }`}
            aria-label="Close modal"
            type="button"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();

            if (isSubmitting) return;

            if (!formData.title.trim()) {
              setError("Please enter a task name.");
              return;
            }

            setError("");
            setIsSubmitting(true);

            if (task) {
              onUpdate({
                ...formData,
                title: formData.title.trim(),
                id: task.id,
              });
            } else {
              onCreate({
                ...formData,
                title: formData.title.trim(),
              });
            }
          }}
          className="space-y-5 px-6 py-6"
        >
          {/* Task name */}
          <div>
            <label
              htmlFor="task-title"
              className={`mb-2 flex items-center gap-2 text-sm font-semibold ${
                isDark ? "text-slate-300" : "text-slate-700"
              }`}
            >
              <ListTodo size={15} className="text-blue-500" />
              Task name
            </label>

            <input
              id="task-title"
              type="text"
              placeholder="e.g. Design homepage"
              value={formData.title}
              onChange={(e) => {
                setFormData({
                  ...formData,
                  title: e.target.value,
                });

                if (e.target.value.trim()) {
                  setError("");
                }
              }}
              className={`w-full rounded-xl border px-4 py-2.5 text-sm font-medium outline-none transition-all duration-200 placeholder:text-slate-500 ${
                isDark
                  ? "border-slate-700 bg-slate-900 text-slate-100 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
              } ${
                error
                  ? isDark
                    ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                    : "border-red-300 focus:border-red-500 focus:ring-red-50"
                  : ""
              }`}
            />

            {error && (
              <p
                className={`mt-2 text-xs font-medium ${
                  isDark ? "text-red-400" : "text-red-600"
                }`}
              >
                {error}
              </p>
            )}
          </div>

          {/* Project */}
          <div>
            <label
              htmlFor="task-project"
              className={`mb-2 flex items-center gap-2 text-sm font-semibold ${
                isDark ? "text-slate-300" : "text-slate-700"
              }`}
            >
              <FolderKanban size={15} className="text-blue-500" />
              Project
            </label>

            <select
              id="task-project"
              value={formData.project}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  project: e.target.value,
                })
              }
              className={`w-full rounded-xl border px-4 py-2.5 text-sm font-medium outline-none transition-all duration-200 ${
                isDark
                  ? "border-slate-700 bg-slate-900 text-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  : "border-slate-200 bg-white text-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
              }`}
            >
              {projects.map((project) => (
                <option key={project.id} value={project.name}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>

          {/* Status + Priority */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Status */}
            <div>
              <label
                htmlFor="task-status"
                className={`mb-2 flex items-center gap-2 text-sm font-semibold ${
                  isDark ? "text-slate-300" : "text-slate-700"
                }`}
              >
                <ListTodo size={15} className="text-blue-500" />
                Status
              </label>

              <select
                id="task-status"
                value={formData.status}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    status: e.target.value,
                  })
                }
                className={`w-full rounded-xl border px-4 py-2.5 text-sm font-medium outline-none transition-all duration-200 ${
                  isDark
                    ? "border-slate-700 bg-slate-900 text-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    : "border-slate-200 bg-white text-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                }`}
              >
                <option>To Do</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </div>

            {/* Priority */}
            <div>
              <label
                htmlFor="task-priority"
                className={`mb-2 flex items-center gap-2 text-sm font-semibold ${
                  isDark ? "text-slate-300" : "text-slate-700"
                }`}
              >
                <Flag size={15} className="text-blue-500" />
                Priority
              </label>

              <select
                id="task-priority"
                value={formData.priority}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    priority: e.target.value,
                  })
                }
                className={`w-full rounded-xl border px-4 py-2.5 text-sm font-medium outline-none transition-all duration-200 ${
                  isDark
                    ? "border-slate-700 bg-slate-900 text-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    : "border-slate-200 bg-white text-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                }`}
              >
                <option>Low priority</option>
                <option>Medium priority</option>
                <option>High priority</option>
              </select>
            </div>
          </div>

          {/* Due date */}
          <div>
            <label
              htmlFor="task-due-date"
              className={`mb-2 flex items-center gap-2 text-sm font-semibold ${
                isDark ? "text-slate-300" : "text-slate-700"
              }`}
            >
              <CalendarDays size={15} className="text-blue-500" />
              Due date
            </label>

            <input
              id="task-due-date"
              type="date"
              value={formData.dueDate}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  dueDate: e.target.value,
                })
              }
              className={`w-full rounded-xl border px-4 py-2.5 text-sm font-medium outline-none transition-all duration-200 ${
                isDark
                  ? "border-slate-700 bg-slate-900 text-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  : "border-slate-200 bg-white text-slate-700 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
              }`}
            />
          </div>

          {/* Footer */}
          <div
            className={`flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end ${
              isDark ? "border-slate-800" : "border-slate-100"
            }`}
          >
            <button
              type="button"
              onClick={onClose}
              className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                isDark
                  ? "border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
                  : "border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800"
              }`}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? task
                  ? "Saving..."
                  : "Creating..."
                : task
                  ? "Save Changes"
                  : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskModal;
