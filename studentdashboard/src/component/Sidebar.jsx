import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  UserPlus,
  CloudSun,
  Settings,
  LogOut,
  GraduationCap,
  X,
} from "lucide-react";

const links = [
  {
    to: "/",
    label: "Dashboard",
    icon: LayoutDashboard,
    end: true,
  },
  {
    to: "/students",
    label: "Students",
    icon: Users,
  },
  {
    to: "/students/add",
    label: "Add Student",
    icon: UserPlus,
  },
  {
    to: "/weather",
    label: "Weather",
    icon: CloudSun,
  },
  {
    to: "/settings",
    label: "Settings",
    icon: Settings,
  },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* MOBILE OVERLAY */}
      {open && (
        <button
          onClick={onClose}
          aria-label="Close sidebar"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`
          fixed left-0 top-0 z-50
          flex h-screen w-[258px] flex-col
          overflow-y-auto
          bg-[#3B2923]
          px-5 py-6
          text-white
          shadow-xl
          transition-transform duration-300
          lg:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >

        {/* LOGO */}
        <div className="mb-10 flex shrink-0 items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#D9C2AE] text-[#3B2923]">
              <GraduationCap size={26} />
            </div>

            <div>
              <h2 className="text-lg font-bold tracking-wide">
                StudentHub
              </h2>

              <p className="text-[10px] tracking-widest text-[#C9B5A6]">
                LEARN • GROW • ACHIEVE
              </p>
            </div>

          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-1 hover:bg-white/10 lg:hidden"
          >
            <X size={20} />
          </button>

        </div>

        {/* SECTION TITLE */}
        <p className="mb-4 px-3 text-[11px] font-semibold uppercase tracking-[2px] text-[#A99182]">
          Workspace
        </p>

        {/* NAVIGATION */}
        <nav className="space-y-2">

          {links.map(({ to, label, icon: Icon, end }) => (

            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#8D6E63] text-white shadow-md"
                    : "text-[#E1D5CC] hover:bg-white/10 hover:translate-x-1"
                }`
              }
            >

              <Icon
                size={19}
                className="shrink-0"
              />

              {label}

            </NavLink>

          ))}

        </nav>

        {/* BOTTOM CARD */}
        <div className="mt-auto rounded-2xl border border-white/10 bg-white/5 p-4">

          <GraduationCap
            size={27}
            className="mb-3 text-[#D9C2AE]"
          />

          <h3 className="font-semibold text-white">
            Keep Learning
          </h3>

          <p className="mt-2 text-xs leading-5 text-[#C5B4A8]">
            Every student has a story. Help them write the next chapter.
          </p>

        </div>

        {/* LOGOUT */}
        <button className="mt-5 flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#D8C9BF] transition hover:bg-white/10">
          <LogOut size={18} />
          Logout
        </button>

      </aside>
    </>
  );
}