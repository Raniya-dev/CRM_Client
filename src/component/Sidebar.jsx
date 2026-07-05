import {
  LayoutDashboard,
  Users,
  UserPlus,
  Settings,
  LogOut,
  LogIn,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/", { replace: true });
  };

  return (
    <aside className="w-64 bg-blue-700 text-white min-h-screen p-6 flex flex-col justify-between">
      <div>
        <h1 className="text-3xl font-bold mb-10">CRM</h1>

        <nav className="space-y-3">
          <Link
            to="/dashboard"
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-blue-600 transition"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

      

          <Link
            to="/addcustomer"
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-blue-600 transition"
          >
            <UserPlus size={20} />
            Add Customer
          </Link>

         
        </nav>
      </div>

      <div className="mt-10">
        {token ? (
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-600 transition"
          >
            <LogOut size={20} />
            Logout
          </button>
        ) : (
          <Link
            to="/"
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-green-600 transition"
          >
            <LogIn size={20} />
            Login
          </Link>
        )}
      </div>
    </aside>
  );
}