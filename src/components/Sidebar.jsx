import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  Settings,
  X,
} from "lucide-react";

const navigationItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Projects",
    icon: FolderKanban,
  },
  {
    name: "Tasks",
    icon: CheckSquare,
  },
  {
    name: "Team",
    icon: Users,
  },
  {
    name: "Settings",
    icon: Settings,
  },
];

function Sidebar({ isOpen, onClose, currentPage, onNavigate, theme }) {
  const isDark = theme === "dark";

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r transition-all duration-300 md:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      } ${
        isDark
          ? "border-slate-800 bg-(--tf-dark-surface) text-slate-200"
          : "border-slate-200 bg-(--tf-light-surface) text-slate-700"
      }`}
    >
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-6">
          <div>
            <h1
              className={`text-xl font-bold tracking-tight ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              Task<span className="text-blue-600">Flow</span>
            </h1>

            <p
              className={`mt-1 text-xs ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              Manage work. Stay focused.
            </p>
          </div>

          {/* Mobile close button */}
          <button
            onClick={onClose}
            className={`rounded-lg p-2 transition-colors md:hidden ${
              isDark
                ? "text-slate-400 hover:bg-slate-800 hover:text-white"
                : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            }`}
            aria-label="Close navigation"
          >
            <X size={19} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="px-4">
          <p
            className={`mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider ${
              isDark ? "text-slate-500" : "text-slate-400"
            }`}
          >
            Workspace
          </p>

          <div className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => onNavigate(item.name)}
                  className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-sm shadow-blue-600/20"
                      : isDark
                        ? "text-slate-400 hover:bg-slate-800 hover:text-white"
                        : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  <Icon
                    size={18}
                    strokeWidth={isActive ? 2.2 : 1.9}
                    className="shrink-0"
                  />

                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Bottom workspace information */}
        <div className="mt-auto px-4 pb-5">
          <div
            className={`rounded-xl border p-4 ${
              isDark
                ? "border-slate-800 bg-slate-900/60"
                : "border-slate-200 bg-slate-50/80"
            }`}
          >
            <p
              className={`text-[11px] font-semibold uppercase tracking-wider ${
                isDark ? "text-slate-500" : "text-slate-400"
              }`}
            >
              Workspace
            </p>

            <div className="mt-3 flex items-center gap-3">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold ${
                  isDark
                    ? "bg-blue-500/10 text-blue-400"
                    : "bg-blue-50 text-blue-700"
                }`}
              >
                N
              </div>

              <div className="min-w-0">
                <p
                  className={`truncate text-sm font-semibold ${
                    isDark ? "text-slate-200" : "text-slate-800"
                  }`}
                >
                  Northstar Labs
                </p>

                <p
                  className={`mt-0.5 text-xs ${
                    isDark ? "text-slate-500" : "text-slate-400"
                  }`}
                >
                  Team workspace
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
