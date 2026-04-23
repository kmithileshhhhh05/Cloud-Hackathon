import { useAuth } from "../context/AuthContext";

function Navbar({ collapsed }) {
  const { user } = useAuth();

  return (
    <div
      className={`fixed top-0 right-0 h-14 bg-white shadow
      flex items-center justify-end px-6 z-10
      transition-all duration-300 ease-in-out
      ${collapsed ? "left-14 sm:left-16" : "left-64"}`}
    >
      <div className="flex items-center gap-4">
        {/* ROLE BADGE */}
        <span
          className={`px-3 py-1 text-xs rounded-full font-medium ${
            user?.role === "admin"
              ? "bg-red-100 text-red-700"
              : user?.role === "internal"
              ? "bg-blue-100 text-blue-700"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {user?.role?.toUpperCase()}
        </span>

        {/* USER EMAIL */}
        <p className="text-sm font-medium text-gray-700 truncate max-w-[200px]">
          {user?.email}
        </p>
      </div>
    </div>
  );
}

export default Navbar;
