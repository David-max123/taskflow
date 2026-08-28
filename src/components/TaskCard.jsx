import { CalendarDays, FolderKanban, Pencil, Flag, Trash2 } from "lucide-react";

import { formatDueDate } from "../utils/dateUtils";

const isOverdue = (dateString) => {
  const today = new Date();
  const dueDate = new Date(`${dateString}T00:00:00`);

  today.setHours(0, 0, 0, 0);

  return dueDate < today;
};

const isDueToday = (dateString) => {
  const today = new Date();
  const dueDate = new Date(`${dateString}T00:00:00`);

  today.setHours(0, 0, 0, 0);

  return dueDate.getTime() === today.getTime();
};

function TaskCard({ task, onEdit, onDelete, theme }) {
  const isDark = theme === "dark";

  const completed = task.status === "Completed";
  const overdue = task.dueDate && isOverdue(task.dueDate);
  const dueToday = task.dueDate && isDueToday(task.dueDate);

  return (
    <div
      className={`rounded-xl border p-4 transition-all duration-200 ${
        isDark
          ? "border-slate-800 bg-[#111827] hover:-translate-y-0.5 hover:border-sky-800 hover:bg-[#151e2e] hover:shadow-lg hover:shadow-black/20"
          : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Task information */}
        <div className="min-w-0 flex-1">
          {/* Task title */}
          <p
            className={`text-sm font-semibold tracking-tight ${
              completed
                ? isDark
                  ? "text-slate-600 line-through"
                  : "text-slate-400 line-through"
                : isDark
                  ? "text-slate-100"
                  : "text-slate-900"
            }`}
          >
            {task.title}
          </p>

          {/* Project */}
          <div
            className={`mt-2 flex items-center gap-1.5 text-xs font-medium ${
              completed
                ? isDark
                  ? "text-slate-600"
                  : "text-slate-400"
                : isDark
                  ? "text-slate-400"
                  : "text-slate-500"
            }`}
          >
            <FolderKanban size={14} strokeWidth={1.8} />
            <span>{task.project}</span>
          </div>

          {/* Priority + Due date */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {/* Priority */}
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                task.priority === "High priority"
                  ? isDark
                    ? "bg-red-950/60 text-red-400"
                    : "bg-red-50 text-red-700"
                  : task.priority === "Medium priority"
                    ? isDark
                      ? "bg-amber-950/60 text-amber-400"
                      : "bg-amber-50 text-amber-700"
                    : isDark
                      ? "bg-slate-800 text-slate-400"
                      : "bg-slate-100 text-slate-600"
              }`}
            >
              <Flag size={12} strokeWidth={2} />
              {task.priority}
            </span>

            {/* Due date */}
            {task.dueDate && (
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                  completed
                    ? isDark
                      ? "text-slate-600"
                      : "text-slate-400"
                    : overdue
                      ? isDark
                        ? "text-red-400"
                        : "text-red-600"
                      : dueToday
                        ? isDark
                          ? "text-amber-400"
                          : "text-amber-600"
                        : isDark
                          ? "text-slate-400"
                          : "text-slate-500"
                }`}
              >
                <CalendarDays size={14} strokeWidth={1.8} />

                {completed
                  ? "Due "
                  : overdue
                    ? "Overdue · "
                    : dueToday
                      ? "Due today · "
                      : "Due "}

                {formatDueDate(task.dueDate)}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1">
          {/* Edit */}
          <button
            onClick={() => onEdit(task)}
            title="Edit task"
            aria-label="Edit task"
            className={`rounded-lg p-2 transition-all duration-200 ${
              isDark
                ? "text-slate-500 hover:bg-sky-950/60 hover:text-sky-400"
                : "text-slate-400 hover:bg-blue-50 hover:text-blue-600"
            }`}
          >
            <Pencil size={15} strokeWidth={2} />
          </button>

          {/* Delete */}
          <button
            onClick={() => onDelete(task.id)}
            title="Delete task"
            aria-label="Delete task"
            className={`rounded-lg p-2 transition-all duration-200 ${
              isDark
                ? "text-slate-500 hover:bg-red-950/60 hover:text-red-400"
                : "text-slate-400 hover:bg-red-50 hover:text-red-600"
            }`}
          >
            <Trash2 size={15} strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
