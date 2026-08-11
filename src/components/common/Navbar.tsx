import { NavLink } from "react-router-dom";
import { LogOut } from "lucide-react";

import { useAuth } from "../../hooks/useAuth";
import NotificationBell from "./NotificationBell";

function Navbar() {
  const { currentUser, logout } = useAuth();

  const active =
    "text-emerald-600 font-semibold";

  const normal =
    "text-slate-600 hover:text-emerald-600 transition";

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b">

      <div className="max-w-7xl mx-auto h-16 px-8 flex justify-between items-center gap-6">

        <h1 className="font-bold text-3xl text-emerald-600">
          Team Task Manager
        </h1>

        <nav className="flex gap-8">

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? active : normal
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/projects"
            className={({ isActive }) =>
              isActive ? active : normal
            }
          >
            Projects
          </NavLink>

          <NavLink
            to="/tasks"
            className={({ isActive }) =>
              isActive ? active : normal
            }
          >
            Tasks
          </NavLink>

          <NavLink
            to="/members"
            className={({ isActive }) =>
              isActive ? active : normal
            }
          >
            Members
          </NavLink>

        </nav>

        <div className="flex items-center gap-4">

          <NotificationBell />

          {currentUser && (
            <div className="flex items-center gap-3">

              <div className="text-right leading-tight">
                <p className="text-sm font-semibold text-slate-800">
                  {currentUser.name}
                </p>
                <p className="text-xs text-slate-500">
                  {currentUser.role === "admin" ? "Admin" : "Member"}
                </p>
              </div>

              <button
                onClick={logout}
                title="Log out"
                className="text-slate-500 hover:text-rose-600 transition"
              >
                <LogOut size={20} />
              </button>

            </div>
          )}

        </div>

      </div>

    </header>
  );
}

export default Navbar;
