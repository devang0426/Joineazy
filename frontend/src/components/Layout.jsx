import { NavLink, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";
import Button from "./ui/Button.jsx";

const links = {
  student: [
    { to: "/assignments", label: "Assignments" },
    { to: "/group", label: "My group" },
  ],
  admin: [
    { to: "/admin/assignments", label: "Assignments" },
    { to: "/admin/analytics", label: "Analytics" },
  ],
};

const linkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 font-medium ${isActive ? "bg-accent-soft text-accent-dark" : "text-muted hover:text-ink"}`;

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <span className="text-lg font-semibold">Joineazy</span>

          <nav className="order-last flex w-full gap-1 md:order-none md:w-auto">
            {links[user.role].map(({ to, label }) => (
              <NavLink key={to} to={to} className={linkClass}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <span className="max-w-32 truncate text-sm text-muted md:max-w-none">{user.name}</span>
            <Button variant="secondary" onClick={logout}>
              Log out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </>
  );
}
