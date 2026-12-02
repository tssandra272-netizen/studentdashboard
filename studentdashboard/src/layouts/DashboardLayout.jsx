import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../component/Sidebar";
import Header from "../component/Header";

export default function DashboardLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#f8f5f0]">

      {/* SIDEBAR */}
      <Sidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      {/* MAIN CONTENT */}
      <div className="flex min-h-screen w-full flex-col lg:ml-[258px] lg:w-[calc(100%-258px)]">

        {/* HEADER */}
        <Header
          onMenu={() => setMenuOpen(true)}
        />

        {/* PAGE CONTENT */}
        <main className="mx-auto w-full max-w-[1600px] flex-1 p-4 sm:p-7">

          <Outlet />

        </main>

        {/* FOOTER */}
        <footer className="px-7 pb-6 text-center text-xs text-[#a69a91]">
          © {new Date().getFullYear()} StudentHub. All rights reserved.
        </footer>

      </div>

    </div>
  );
}