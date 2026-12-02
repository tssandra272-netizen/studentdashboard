import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  Bell,
  Menu,
  Search,
  ChevronDown,
  User,
  LogOut,
} from "lucide-react";

const titles = {
  "/": ["Dashboard", "Welcome back! Here's your student overview."],
  "/students": ["Student Directory", "Manage all your student records."],
  "/students/add": ["Add Student", "Create a new student profile."],
  "/weather": ["Weather", "Check current weather information."],
  "/settings": ["Settings", "Manage your preferences."],
};

export default function Header({ onMenu }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);

  const [title, subtitle] =
    titles[location.pathname] || [
      "StudentHub",
      "Manage your student community.",
    ];

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(
        `/students?search=${encodeURIComponent(search.trim())}`
      );
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#EEE5DC] bg-white px-4 py-3 sm:px-7">

      {/* TOP HEADER */}

      <div className="flex items-center justify-between gap-4">

        {/* LEFT */}

        <div className="flex flex-1 items-center gap-3">

          <button
            onClick={onMenu}
            className="rounded-lg p-2 text-[#604238] hover:bg-[#F5EEE8] lg:hidden"
          >
            <Menu size={21} />
          </button>

          {/* SEARCH */}

          <form
            onSubmit={handleSearch}
            className="hidden w-full max-w-sm items-center gap-2 rounded-xl border border-[#EEE5DC] bg-[#FAF8F5] px-3 py-2.5 sm:flex"
          >
            <Search size={17} className="text-[#9B8B80]" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search students..."
              className="w-full bg-transparent text-sm text-[#3B2923] outline-none placeholder:text-[#A69A91]"
            />
          </form>

          {/* MOBILE TITLE */}

          <div className="sm:hidden">
            <h2 className="text-sm font-bold text-[#3B2923]">
              {title}
            </h2>
          </div>

        </div>

        {/* RIGHT */}

        <div className="flex items-center gap-3 sm:gap-5">

          {/* NOTIFICATION */}

          <button className="relative rounded-xl p-2 text-[#795548] transition hover:bg-[#F5EEE8]">
            <Bell size={20} />

            <span className="absolute right-1 top-1 h-2 w-2 rounded-full border-2 border-white bg-[#B77957]" />
          </button>

          {/* PROFILE */}

          <div className="relative">

            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-[#F8F5F0]"
            >

              <img
                src="https://i.pravatar.cc/100?img=12"
                alt="Admin"
                className="h-9 w-9 rounded-full border-2 border-[#E8D8CA] object-cover"
              />

              <div className="hidden text-left sm:block">
                <p className="text-xs font-bold text-[#3B2923]">
                  Admin User
                </p>

                <p className="text-[10px] text-[#9B8B80]">
                  Administrator
                </p>
              </div>

              <ChevronDown
                size={15}
                className="hidden text-[#795548] sm:block"
              />

            </button>

            {/* PROFILE DROPDOWN */}

            {profileOpen && (
              <div className="absolute right-0 top-14 w-48 rounded-xl border border-[#EEE5DC] bg-white p-2 shadow-xl">

                <button
                  onClick={() => {
                    navigate("/settings");
                    setProfileOpen(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#604238] hover:bg-[#F8F5F0]"
                >
                  <User size={17} />
                  My Profile
                </button>

                <button
                  onClick={() => setProfileOpen(false)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#604238] hover:bg-[#F8F5F0]"
                >
                  <LogOut size={17} />
                  Logout
                </button>

              </div>
            )}

          </div>

        </div>

      </div>

      {/* PAGE TITLE */}

      <div className="mt-4 hidden sm:block">

        <h1 className="text-xl font-bold tracking-tight text-[#3B2923]">
          {title}
        </h1>

        <p className="mt-1 text-xs text-[#95877E]">
          {subtitle}
        </p>

      </div>

    </header>
  );
}