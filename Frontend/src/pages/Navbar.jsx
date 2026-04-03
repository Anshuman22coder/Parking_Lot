import { Link } from "react-router-dom";

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    const confirm = window.confirm("Are you sure you want to logout?");
   if (!confirm) return;
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <nav className="bg-white shadow-md px-6 py-3 flex justify-between items-center">

      {/* LEFT: LOGO */}
      <h1 className="text-xl font-bold text-blue-600">
        🚗 Parking System
      </h1>

      {/* CENTER: MENU */}
      <div className="flex gap-6 items-center">

        {/* 👤 COMMON (User + Admin) */}
        <Link to="/entry" className="hover:text-blue-500">
          Entry
        </Link>

        <Link to="/exit" className="hover:text-blue-500">
          Exit
        </Link>

        {/* 🔐 ADMIN ONLY */}
        {user?.role === "ADMIN" && (
          <Link to="/admin" className="hover:text-blue-500 font-semibold">
            Dashboard
          </Link>
        )}

      </div>

      {/* RIGHT: USER INFO + LOGOUT */}
      <div className="flex items-center gap-4">

        <span className="text-sm text-gray-600">
          {user?.role || "Guest"}
        </span>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
        >
          Logout
        </button>

      </div>
    </nav>
  );
};

export default Navbar;