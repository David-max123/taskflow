import { Sun, Moon, Palette } from "lucide-react";

function Settings({ theme, setTheme }) {
  const isDark = theme === "dark";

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
            Settings
          </h2>

          <p
            className={`mt-2 text-sm font-medium ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Customize your TaskFlow workspace.
          </p>
        </div>

        {/* Appearance */}
        <div
          className={`rounded-2xl border p-6 shadow-sm ${
            isDark
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200/80 bg-white"
          }`}
        >
          {/* Appearance Header */}
          <div className="flex items-start gap-4">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                isDark
                  ? "bg-blue-500/10 text-blue-400"
                  : "bg-blue-50 text-blue-600"
              }`}
            >
              <Palette size={19} />
            </div>

            <div>
              <h3
                className={`text-lg font-bold tracking-tight ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                Appearance
              </h3>

              <p
                className={`mt-1 text-sm font-medium ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Choose how TaskFlow looks on your device.
              </p>
            </div>
          </div>

          {/* Theme */}
          <div className="mt-7">
            <p
              className={`text-sm font-semibold ${
                isDark ? "text-slate-300" : "text-slate-700"
              }`}
            >
              Theme
            </p>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* Light */}
              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`group rounded-xl border p-4 text-left transition-all duration-200 ${
                  theme === "light"
                    ? "border-blue-500 bg-blue-50/60 shadow-sm"
                    : isDark
                      ? "border-slate-700 bg-slate-800 hover:border-slate-600 hover:bg-slate-800/80"
                      : "border-slate-200 bg-white hover:border-blue-200 hover:bg-blue-50/30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      theme === "light"
                        ? "bg-blue-600 text-white"
                        : isDark
                          ? "bg-slate-700 text-slate-400"
                          : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    <Sun size={18} />
                  </div>

                  <div>
                    <p
                      className={`text-sm font-bold ${
                        theme === "light"
                          ? "text-blue-700"
                          : isDark
                            ? "text-slate-200"
                            : "text-slate-800"
                      }`}
                    >
                      Light
                    </p>

                    <p
                      className={`mt-0.5 text-xs ${
                        isDark ? "text-slate-500" : "text-slate-500"
                      }`}
                    >
                      Ocean Blue
                    </p>
                  </div>
                </div>
              </button>

              {/* Dark */}
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`group rounded-xl border p-4 text-left transition-all duration-200 ${
                  theme === "dark"
                    ? "border-blue-600 bg-slate-800 shadow-sm"
                    : isDark
                      ? "border-slate-700 bg-slate-800 hover:border-slate-600 hover:bg-slate-700"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      theme === "dark"
                        ? "bg-blue-500 text-white"
                        : isDark
                          ? "bg-slate-700 text-slate-400"
                          : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    <Moon size={18} />
                  </div>

                  <div>
                    <p
                      className={`text-sm font-bold ${
                        theme === "dark"
                          ? "text-white"
                          : isDark
                            ? "text-slate-200"
                            : "text-slate-800"
                      }`}
                    >
                      Dark
                    </p>

                    <p
                      className={`mt-0.5 text-xs ${
                        theme === "dark" ? "text-slate-400" : "text-slate-500"
                      }`}
                    >
                      Midnight Dark
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Current Theme */}
          <div
            className={`mt-6 rounded-xl border px-4 py-3 ${
              isDark
                ? "border-slate-800 bg-slate-800/60"
                : "border-slate-100 bg-slate-50"
            }`}
          >
            <p
              className={`text-xs font-medium ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              Current theme
            </p>

            <p
              className={`mt-1 text-sm font-bold ${
                isDark ? "text-slate-200" : "text-slate-800"
              }`}
            >
              {theme === "dark" ? "Midnight Dark" : "Ocean Blue"}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Settings;
