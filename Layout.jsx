import { NavLink, useNavigate } from "react-router-dom";
import { Boxes, CircleArrowOutUpRight, LayoutDashboard, LogOut, PackagePlus, ScrollText } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const menuItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/spare-part", label: "SparePart", icon: Boxes },
  { to: "/stock-in", label: "StockIn", icon: PackagePlus },
  { to: "/stock-out", label: "StockOut", icon: CircleArrowOutUpRight },
  { to: "/reports", label: "Reports", icon: ScrollText },
];

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen p-4 md:p-6">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl grid-cols-1 overflow-hidden rounded-3xl border border-brand-100 bg-white/85 shadow-card backdrop-blur md:grid-cols-[260px_1fr]">
        <aside className="border-b border-brand-100 bg-gradient-to-b from-brand-100/70 to-white p-4 md:border-b-0 md:border-r md:p-6">
          <h1 className="text-2xl font-bold tracking-tight text-brand-900">SmartPark SIMS</h1>
          <p className="mt-1 text-sm text-brand-700">Welcome, {user?.username}</p>

          <nav className="mt-6 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-brand-600 text-white shadow-lg shadow-brand-600/30"
                        : "text-brand-800 hover:bg-brand-100 hover:translate-x-1"
                    }`
                  }
                >
                  <Icon size={18} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <button
            onClick={handleLogout}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
          >
            <LogOut size={16} /> Logout
          </button>
        </aside>

        <main className="p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
