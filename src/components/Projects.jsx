import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  FolderKanban,
  ListTodo,
  X,
} from "lucide-react";

import { projects } from "../data/projects";
import { formatDueDate } from "../utils/dateUtils";

function Projects({ taskList, theme }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const isDark = theme === "dark";

  const getProjectProgress = (projectName) => {
    const projectTasks = taskList.filter(
      (task) => task.project === projectName,
    );

    if (projectTasks.length === 0) {
      return 0;
    }

    const completedTasks = projectTasks.filter(
      (task) => task.status === "Completed",
    );

    return Math.round((completedTasks.length / projectTasks.length) * 100);
  };

  const getProjectTaskCount = (projectName) => {
    return taskList.filter((task) => task.project === projectName).length;
  };

  const getCompletedTaskCount = (projectName) => {
    return taskList.filter(
      (task) => task.project === projectName && task.status === "Completed",
    ).length;
  };

  const selectedProjectTasks = selectedProject
    ? taskList.filter((task) => task.project === selectedProject.name)
    : [];

  return (
    <main
      className={`flex-1 p-6 transition-colors duration-300 lg:p-8 ${
        isDark ? "bg-[#070d18]" : "bg-[#f4f8fc]"
      }`}
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <p
            className={`mb-1 text-sm font-medium ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Workspace
          </p>

          <h2
            className={`text-3xl font-extrabold tracking-tight ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            Projects
          </h2>

          <p
            className={`mt-2 text-sm font-medium ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Manage your team's projects and track their progress.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const progress = getProjectProgress(project.name);
            const taskCount = getProjectTaskCount(project.name);
            const completedCount = getCompletedTaskCount(project.name);

            return (
              <div
                key={project.id}
                className={`group rounded-2xl border p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 ${
                  isDark
                    ? "border-slate-800 bg-[#0d1626] hover:border-blue-900 hover:shadow-black/20"
                    : "border-slate-200/80 bg-white hover:border-blue-200 hover:shadow-md"
                }`}
              >
                {/* Project Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-start gap-3">
                    <div
                      className={`shrink-0 rounded-xl p-2.5 transition-colors duration-200 ${
                        isDark
                          ? "bg-blue-950/70 text-blue-400 group-hover:bg-blue-900/70"
                          : "bg-blue-50 text-blue-600 group-hover:bg-blue-100"
                      }`}
                    >
                      <FolderKanban size={20} strokeWidth={2} />
                    </div>

                    <div className="min-w-0">
                      <h3
                        className={`truncate font-bold tracking-tight ${
                          isDark ? "text-slate-100" : "text-slate-900"
                        }`}
                      >
                        {project.name}
                      </h3>

                      <p
                        className={`mt-1 text-sm font-medium ${
                          isDark ? "text-slate-500" : "text-slate-500"
                        }`}
                      >
                        {completedCount} of {taskCount} tasks completed
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                      isDark
                        ? "bg-blue-950/70 text-blue-300"
                        : "bg-blue-50 text-blue-700"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Progress */}
                <div className="mt-6">
                  <div
                    className={`mb-2 flex items-center justify-between text-xs font-semibold ${
                      isDark ? "text-slate-500" : "text-slate-500"
                    }`}
                  >
                    <span>Progress</span>

                    <span
                      className={isDark ? "text-blue-400" : "text-blue-600"}
                    >
                      {progress}%
                    </span>
                  </div>

                  <div
                    className={`h-2 overflow-hidden rounded-full ${
                      isDark ? "bg-slate-800" : "bg-slate-100"
                    }`}
                  >
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all duration-500"
                      style={{
                        width: `${progress}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-6 flex items-center justify-between">
                  <div
                    className={`flex items-center gap-1.5 text-xs font-medium ${
                      isDark ? "text-slate-500" : "text-slate-400"
                    }`}
                  >
                    <ListTodo size={14} strokeWidth={1.8} />

                    <span>
                      {taskCount} {taskCount === 1 ? "task" : "tasks"}
                    </span>
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-semibold transition-all duration-200 ${
                      isDark
                        ? "text-blue-400 hover:bg-blue-950/70 hover:text-blue-300"
                        : "text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                    }`}
                  >
                    View project
                    <ArrowRight
                      size={15}
                      strokeWidth={2}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Project Details */}
        {selectedProject && (
          <div
            className={`mt-10 overflow-hidden rounded-2xl border shadow-sm transition-colors duration-300 ${
              isDark
                ? "border-slate-800 bg-[#0d1626]"
                : "border-slate-200/80 bg-white"
            }`}
          >
            {/* Details Header */}
            <div
              className={`flex flex-col gap-4 border-b px-6 py-5 sm:flex-row sm:items-center sm:justify-between ${
                isDark ? "border-slate-800" : "border-slate-100"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`rounded-xl p-2.5 ${
                    isDark
                      ? "bg-blue-950/70 text-blue-400"
                      : "bg-blue-50 text-blue-600"
                  }`}
                >
                  <FolderKanban size={20} strokeWidth={2} />
                </div>

                <div>
                  <p
                    className={`text-xs font-semibold uppercase tracking-wide ${
                      isDark ? "text-blue-400" : "text-blue-600"
                    }`}
                  >
                    Project details
                  </p>

                  <h3
                    className={`mt-1 text-2xl font-bold tracking-tight ${
                      isDark ? "text-slate-100" : "text-slate-900"
                    }`}
                  >
                    {selectedProject.name}
                  </h3>
                </div>
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className={`inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 ${
                  isDark
                    ? "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-700"
                }`}
              >
                <X size={16} strokeWidth={2} />
                Close
              </button>
            </div>

            {/* Project Tasks */}
            <div className="p-6">
              {selectedProjectTasks.length > 0 ? (
                <div className="space-y-3">
                  {selectedProjectTasks.map((task) => (
                    <div
                      key={task.id}
                      className={`rounded-xl border p-4 transition-all duration-200 ${
                        isDark
                          ? "border-slate-800 bg-[#111827] hover:border-blue-900/70 hover:bg-blue-950/20"
                          : "border-slate-200 hover:border-blue-100 hover:bg-blue-50/30"
                      }`}
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            {task.status === "Completed" ? (
                              <CheckCircle2
                                size={17}
                                className="shrink-0 text-emerald-500"
                                strokeWidth={2}
                              />
                            ) : (
                              <ListTodo
                                size={17}
                                className={`shrink-0 ${
                                  isDark ? "text-blue-400" : "text-blue-500"
                                }`}
                                strokeWidth={2}
                              />
                            )}

                            <p
                              className={`font-semibold ${
                                task.status === "Completed"
                                  ? isDark
                                    ? "text-slate-600 line-through"
                                    : "text-slate-400 line-through"
                                  : isDark
                                    ? "text-slate-200"
                                    : "text-slate-900"
                              }`}
                            >
                              {task.title}
                            </p>
                          </div>

                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            {/* Status */}
                            <span
                              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                                task.status === "Completed"
                                  ? isDark
                                    ? "bg-emerald-950/70 text-emerald-400"
                                    : "bg-emerald-50 text-emerald-700"
                                  : task.status === "In Progress"
                                    ? isDark
                                      ? "bg-blue-950/70 text-blue-400"
                                      : "bg-blue-50 text-blue-700"
                                    : isDark
                                      ? "bg-slate-800 text-slate-400"
                                      : "bg-slate-100 text-slate-600"
                              }`}
                            >
                              {task.status}
                            </span>

                            {/* Priority */}
                            <span
                              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                                task.priority === "High priority"
                                  ? isDark
                                    ? "bg-red-950/70 text-red-400"
                                    : "bg-red-50 text-red-700"
                                  : task.priority === "Medium priority"
                                    ? isDark
                                      ? "bg-amber-950/70 text-amber-400"
                                      : "bg-amber-50 text-amber-700"
                                    : isDark
                                      ? "bg-slate-800 text-slate-400"
                                      : "bg-slate-100 text-slate-600"
                              }`}
                            >
                              {task.priority}
                            </span>
                          </div>
                        </div>

                        {task.dueDate && (
                          <span
                            className={`shrink-0 text-xs font-medium ${
                              isDark ? "text-slate-500" : "text-slate-400"
                            }`}
                          >
                            Due {formatDueDate(task.dueDate)}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  className={`rounded-xl border border-dashed px-6 py-8 text-center ${
                    isDark
                      ? "border-slate-700 bg-slate-950/40"
                      : "border-slate-300 bg-slate-50/50"
                  }`}
                >
                  <FolderKanban
                    size={24}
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
                    No tasks in this project
                  </p>

                  <p
                    className={`mt-1 text-xs font-medium ${
                      isDark ? "text-slate-600" : "text-slate-400"
                    }`}
                  >
                    Tasks assigned to this project will appear here.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default Projects;
