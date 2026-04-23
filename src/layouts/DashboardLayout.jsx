import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <div
        className={`relative min-h-screen transition-all duration-300 ease-in-out
        ${collapsed ? "ml-14 sm:ml-16" : "ml-64"}`}
      >
        {/* Navbar adjusts too */}
        <Navbar collapsed={collapsed} />

        <main
          className="pt-14 p-6 bg-gray-100 min-h-screen
          transition-all duration-300 ease-in-out"
        >
          <Outlet />
        </main>
      </div>
    </>
  );
}

export default DashboardLayout;
