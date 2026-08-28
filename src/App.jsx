import { useEffect, useState } from "react";
import { tasks } from "./data/tasks";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Projects from "./components/Projects";
import Tasks from "./components/Tasks";
import Team from "./components/Team";
import Settings from "./components/Settings";
import { initialMembers } from "./data/members";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState(() => {
    return localStorage.getItem("taskflow-current-page") || "Dashboard";
  });

  const [taskList, setTaskList] = useState(() => {
    const savedTasks = localStorage.getItem("taskflow-tasks");

    return savedTasks ? JSON.parse(savedTasks) : tasks;
  });

  const [memberList, setMemberList] = useState(() => {
    const savedMembers = localStorage.getItem("taskflow-members");

    return savedMembers ? JSON.parse(savedMembers) : initialMembers;
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("taskflow-theme") || "light";
  });

  const isDark = theme === "dark";

  useEffect(() => {
    localStorage.setItem("taskflow-tasks", JSON.stringify(taskList));
  }, [taskList]);

  useEffect(() => {
    localStorage.setItem("taskflow-members", JSON.stringify(memberList));
  }, [memberList]);

  useEffect(() => {
    localStorage.setItem("taskflow-current-page", currentPage);
  }, [currentPage]);

  useEffect(() => {
    localStorage.setItem("taskflow-theme", theme);
  }, [theme]);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    setIsSidebarOpen(false);
  };

  return (
    <div
      className={`min-h-screen flex transition-colors duration-300 ${
        isDark
          ? "bg-(--tf-dark-bg) text-slate-100"
          : "bg-(--tf-light-bg) text-slate-900"
      }`}
    >
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        theme={theme}
      />

      <div className="flex-1 min-w-0 md:ml-64">
        {/* Mobile overlay */}
        {isSidebarOpen && (
          <div
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          />
        )}

        {/* Mobile Header */}
        <div
          className={`flex items-center justify-between border-b px-4 py-4 transition-colors duration-300 md:hidden ${
            isDark
              ? "border-slate-800 bg-(--tf-dark-surface)"
              : "border-slate-200 bg-(--tf-light-surface)"
          }`}
        >
          <h1
            className={`text-lg font-bold tracking-tight ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Task<span className="text-blue-500">Flow</span>
          </h1>

          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className={`rounded-lg p-2 transition-colors duration-200 ${
              isDark
                ? "text-slate-400 hover:bg-slate-800 hover:text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
            aria-label="Toggle navigation"
          >
            ☰
          </button>
        </div>

        {currentPage === "Dashboard" && (
          <Dashboard
            taskList={taskList}
            setTaskList={setTaskList}
            memberList={memberList}
            onNavigate={handleNavigate}
            theme={theme}
          />
        )}

        {currentPage === "Projects" && (
          <Projects taskList={taskList} theme={theme} />
        )}

        {currentPage === "Tasks" && (
          <Tasks taskList={taskList} setTaskList={setTaskList} theme={theme} />
        )}

        {currentPage === "Team" && (
          <Team
            memberList={memberList}
            setMemberList={setMemberList}
            theme={theme}
          />
        )}

        {currentPage === "Settings" && (
          <Settings theme={theme} setTheme={setTheme} />
        )}
      </div>
    </div>
  );
}

export default App;
