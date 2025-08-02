import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Rocket, CreditCard, BarChart, LogOut } from "lucide-react";

const navItems = [
  { label: "Home", icon: <LayoutDashboard size={18} />, path: "/dashboard" },
  { label: "Deployments", icon: <Rocket size={18} />, path: "/deployments" },
  { label: "Billing", icon: <CreditCard size={18} />, path: "/billing" },
  { label: "Usage", icon: <BarChart size={18} />, path: "/usage" },
];

const DashboardLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const name = localStorage.getItem("spectra_name");
  const firstName = name?.split(" ")[0] || "User";

  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("spectra_token");
    localStorage.removeItem("spectra_name");
    navigate("/auth");
  };

  return (
    <div className="flex h-screen bg-[#f9fbfc]">
      {/* Sidebar */}
      <div className="w-64 bg-[#00477B] text-white flex flex-col shadow-xl">
        <div className="p-6 text-xl font-bold border-b border-white/10">
          Spectra
        </div>
        <nav className="flex flex-col gap-1 p-4">
          {navItems.map(({ label, icon, path }) => (
            <Link
              key={label}
              to={path}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                location.pathname === path
                  ? "bg-[#50D6FE] text-[#00477B] font-semibold"
                  : "hover:bg-white/10"
              }`}
            >
              {icon}
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto p-4 text-sm text-white/60">© Binary, 2025</div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <div className="flex justify-end items-center px-6 py-4 bg-white border-b border-gray-200 shadow-sm relative">
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 bg-[#00477B] text-white px-4 py-2 rounded-full hover:bg-[#00365d] transition"
            >
              <div className="w-8 h-8 rounded-full bg-[#50D6FE] flex items-center justify-center text-[#00477B] font-bold">
                {firstName.charAt(0).toUpperCase()}
              </div>
              <span className="hidden sm:block font-medium">{firstName}</span>
            </button>
            {open && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                <div className="px-4 py-2 text-gray-600 text-sm border-b">
                  Signed in as<br />
                  <span className="font-semibold text-[#00477B]">{firstName}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
