import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import logo from "../assets/phoenix-logo.svg";
import dashboardIcon from "../assets/dashboard.svg";
import eventIcon from "../assets/event.svg";
import adminIcon from "../assets/admin.svg";

function Sidebar({ collapsed, setCollapsed }) {
  const { user, logout } = useAuth();

  return (
    <div
      className={`fixed left-0 top-0 h-screen bg-gray-100 text-gray-900 flex flex-col
      transition-all duration-300 ease-in-out
      ${collapsed ? "w-14 sm:w-16" : "w-64"}`}
    >
      {/* LOGO */}
      <div className="flex justify-center p-4">
        <img
          src={logo}
          alt="Phoenix Live"
          className={`transition-all duration-300 ease-in-out
            ${collapsed ? "h-8 sm:h-9" : "h-14"}
          `}
        />
      </div>

      {/* COLLAPSE / EXPAND CONTROL */}
      <div className="px-2 mb-2">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`w-full flex items-center rounded-md px-2 py-2
          transition-all duration-300
          text-gray-600 hover:text-gray-900 hover:bg-gray-200
          ${collapsed ? "justify-center" : "justify-end"}`}
        >
          <span className="text-xl">
            {collapsed ? "❯" : "❮"}
          </span>
        </button>
      </div>

      {/* NAV */}
      <nav className="flex-1 space-y-1 px-2">
        <SidebarItem
          to="/dashboard"
          icon={dashboardIcon}
          label="Dashboard"
          collapsed={collapsed}
        />

        <SidebarItem
          to="/events"
          icon={eventIcon}
          label="Events"
          collapsed={collapsed}
        />

        {user?.role === "admin" && (
          <SidebarItem
            to="/admin"
            icon={adminIcon}
            label="Admin Panel"
            collapsed={collapsed}
          />
        )}
      </nav>

      {/* LOGOUT */}
      <div className="p-4 border-t border-gray-300">
        <button
          onClick={logout}
          className={`flex items-center text-red-500 hover:text-red-600 transition
          ${collapsed ? "justify-center" : "gap-3"}`}
        >
          <span className="text-lg">⏻</span>
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
}

function SidebarItem({ to, icon, label, collapsed }) {
  return (
    <Link
      to={to}
      className={`flex items-center rounded-md px-2 py-3
      transition-all duration-300
      text-gray-700 hover:text-gray-900 hover:bg-gray-200
      ${collapsed ? "justify-center" : "gap-4"}`}
    >
      <img
        src={icon}
        alt={label}
        className="h-6 w-6"
      />

      {!collapsed && (
        <span className="font-medium whitespace-nowrap">
          {label}
        </span>
      )}
    </Link>
  );
}

export default Sidebar;
