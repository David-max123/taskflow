import { useState } from "react";
import { Mail, Plus, ShieldCheck, UserPlus, Users, X } from "lucide-react";

function Team({ memberList, setMemberList, theme }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Frontend Developer",
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  const isDark = theme === "dark";

  const activeMembers = memberList.filter(
    (member) => member.status === "Active",
  ).length;

  const awayMembers = memberList.filter(
    (member) => member.status === "Away",
  ).length;

  const openModal = () => {
    setFormData({
      name: "",
      email: "",
      role: "Frontend Developer",
    });

    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      return;
    }

    const newMember = {
      id: Date.now(),
      name: formData.name.trim(),
      email: formData.email.trim(),
      role: formData.role,
      status: "Active",
    };

    setMemberList((currentMembers) => [...currentMembers, newMember]);

    setFormData({
      name: "",
      email: "",
      role: "Frontend Developer",
    });

    setIsModalOpen(false);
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

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                className={`text-3xl font-extrabold tracking-tight ${
                  isDark ? "text-white" : "text-slate-950"
                }`}
              >
                Team
              </h2>

              <p
                className={`mt-2 text-sm font-medium ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Manage your workspace members and their roles.
              </p>
            </div>

            <button
              onClick={openModal}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
            >
              <Plus size={17} strokeWidth={2.5} />
              Add Member
            </button>
          </div>
        </div>

        {/* Team Stats */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {/* Total Members */}
          <div
            className={`rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${
              isDark
                ? "border-slate-800 bg-slate-900 hover:border-blue-700"
                : "border-slate-200/80 bg-white hover:border-blue-200"
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p
                  className={`text-sm font-semibold ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Total Members
                </p>

                <p
                  className={`mt-2 text-3xl font-extrabold tracking-tight ${
                    isDark ? "text-blue-400" : "text-blue-600"
                  }`}
                >
                  {memberList.length}
                </p>
              </div>

              <div
                className={`rounded-xl p-2.5 ${
                  isDark
                    ? "bg-blue-500/10 text-blue-400"
                    : "bg-blue-50 text-blue-600"
                }`}
              >
                <Users size={20} strokeWidth={2} />
              </div>
            </div>
          </div>

          {/* Active */}
          <div
            className={`rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${
              isDark
                ? "border-slate-800 bg-slate-900 hover:border-emerald-700"
                : "border-slate-200/80 bg-white hover:border-emerald-200"
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p
                  className={`text-sm font-semibold ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Active
                </p>

                <p className="mt-2 text-3xl font-extrabold tracking-tight text-emerald-500">
                  {activeMembers}
                </p>
              </div>

              <div
                className={`rounded-xl p-2.5 ${
                  isDark
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "bg-emerald-50 text-emerald-600"
                }`}
              >
                <ShieldCheck size={20} strokeWidth={2} />
              </div>
            </div>
          </div>

          {/* Away */}
          <div
            className={`rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${
              isDark
                ? "border-slate-800 bg-slate-900 hover:border-amber-700"
                : "border-slate-200/80 bg-white hover:border-amber-200"
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p
                  className={`text-sm font-semibold ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Away
                </p>

                <p className="mt-2 text-3xl font-extrabold tracking-tight text-amber-500">
                  {awayMembers}
                </p>
              </div>

              <div
                className={`rounded-xl p-2.5 ${
                  isDark
                    ? "bg-amber-500/10 text-amber-400"
                    : "bg-amber-50 text-amber-600"
                }`}
              >
                <Users size={20} strokeWidth={2} />
              </div>
            </div>
          </div>
        </div>

        {/* Members */}
        <div
          className={`overflow-hidden rounded-2xl border shadow-sm ${
            isDark
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200/80 bg-white"
          }`}
        >
          {/* Section Header */}
          <div
            className={`border-b p-6 ${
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
                <Users size={20} strokeWidth={2} />
              </div>

              <div>
                <h3
                  className={`text-lg font-bold tracking-tight ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  Team Members
                </h3>

                <p
                  className={`mt-1 text-sm font-medium ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  Everyone working in the Northstar Labs workspace.
                </p>
              </div>
            </div>
          </div>

          {/* Member List */}
          <div
            className={`divide-y ${
              isDark ? "divide-slate-800" : "divide-slate-100"
            }`}
          >
            {memberList.map((member) => (
              <div
                key={member.id}
                className={`flex flex-col gap-4 p-5 transition-colors duration-200 sm:flex-row sm:items-center sm:justify-between ${
                  isDark ? "hover:bg-slate-800/50" : "hover:bg-blue-50/30"
                }`}
              >
                {/* Member Identity */}
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                      isDark
                        ? "bg-blue-500/10 text-blue-400"
                        : "bg-blue-50 text-blue-600"
                    }`}
                  >
                    {member.name
                      .split(" ")
                      .map((name) => name[0])
                      .join("")
                      .slice(0, 2)}
                  </div>

                  <div className="min-w-0">
                    <p
                      className={`font-semibold ${
                        isDark ? "text-slate-100" : "text-slate-900"
                      }`}
                    >
                      {member.name}
                    </p>

                    <div className="mt-1 flex items-center gap-1.5">
                      <Mail
                        size={13}
                        strokeWidth={1.8}
                        className={isDark ? "text-slate-500" : "text-slate-400"}
                      />

                      <p
                        className={`truncate text-sm font-medium ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        {member.email}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Member Details */}
                <div className="flex flex-wrap items-center gap-4 sm:justify-end sm:gap-6">
                  <div>
                    <p
                      className={`mb-1 text-xs font-semibold uppercase tracking-wide ${
                        isDark ? "text-slate-500" : "text-slate-400"
                      }`}
                    >
                      Role
                    </p>

                    <p
                      className={`text-sm font-semibold ${
                        isDark ? "text-slate-300" : "text-slate-700"
                      }`}
                    >
                      {member.role}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      member.status === "Active"
                        ? isDark
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-emerald-50 text-emerald-700"
                        : isDark
                          ? "bg-amber-500/10 text-amber-400"
                          : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {member.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Member Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            onClick={closeModal}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <div
            className={`relative w-full max-w-lg rounded-2xl border p-6 shadow-2xl ${
              isDark
                ? "border-slate-700 bg-slate-900"
                : "border-slate-200 bg-white"
            }`}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div
                  className={`rounded-xl p-2.5 ${
                    isDark
                      ? "bg-blue-500/10 text-blue-400"
                      : "bg-blue-50 text-blue-600"
                  }`}
                >
                  <UserPlus size={20} strokeWidth={2} />
                </div>

                <div>
                  <h2
                    className={`text-xl font-bold tracking-tight ${
                      isDark ? "text-white" : "text-slate-900"
                    }`}
                  >
                    Add Team Member
                  </h2>

                  <p
                    className={`mt-1 text-sm font-medium ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Add someone to your workspace.
                  </p>
                </div>
              </div>

              <button
                onClick={closeModal}
                className={`rounded-lg p-2 transition-colors ${
                  isDark
                    ? "text-slate-500 hover:bg-slate-800 hover:text-slate-200"
                    : "text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                }`}
                aria-label="Close modal"
              >
                <X size={18} strokeWidth={2} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="member-name"
                  className={`mb-2 block text-sm font-semibold ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  Full name
                </label>

                <input
                  id="member-name"
                  type="text"
                  placeholder="e.g. John Smith"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  className={`w-full rounded-xl border px-4 py-2.5 text-sm font-medium outline-none transition-all duration-200 placeholder:text-slate-500 ${
                    isDark
                      ? "border-slate-700 bg-slate-800 text-slate-100 focus:border-blue-500 focus:bg-slate-800 focus:ring-4 focus:ring-blue-500/10"
                      : "border-slate-200 bg-slate-50 text-slate-700 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
                  }`}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="member-email"
                  className={`mb-2 block text-sm font-semibold ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  Email
                </label>

                <input
                  id="member-email"
                  type="email"
                  placeholder="e.g. john@company.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                  className={`w-full rounded-xl border px-4 py-2.5 text-sm font-medium outline-none transition-all duration-200 placeholder:text-slate-500 ${
                    isDark
                      ? "border-slate-700 bg-slate-800 text-slate-100 focus:border-blue-500 focus:bg-slate-800 focus:ring-4 focus:ring-blue-500/10"
                      : "border-slate-200 bg-slate-50 text-slate-700 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
                  }`}
                />
              </div>

              {/* Role */}
              <div>
                <label
                  htmlFor="member-role"
                  className={`mb-2 block text-sm font-semibold ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  Role
                </label>

                <select
                  id="member-role"
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      role: e.target.value,
                    })
                  }
                  className={`w-full rounded-xl border px-4 py-2.5 text-sm font-medium outline-none transition-all duration-200 ${
                    isDark
                      ? "border-slate-700 bg-slate-800 text-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                      : "border-slate-200 bg-slate-50 text-slate-600 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                  }`}
                >
                  <option>Product Manager</option>
                  <option>UI/UX Designer</option>
                  <option>Frontend Developer</option>
                  <option>Backend Developer</option>
                  <option>Marketing Manager</option>
                </select>
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isDark
                      ? "border-slate-700 text-slate-300 hover:bg-slate-800"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md"
                >
                  <Plus size={17} strokeWidth={2.5} />
                  Add Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

export default Team;
