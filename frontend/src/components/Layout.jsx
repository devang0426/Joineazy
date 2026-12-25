import { NavLink, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";
import Logo from "./Logo.jsx";
import Button from "./ui/Button.jsx";
import Toaster from "./ui/Toaster.jsx";

const links = {
  student: [{ to: "/courses", label: "Courses" }],
  // `end` keeps Dashboard from staying marked on the pages below it, like Analytics.
  professor: [
    { to: "/professor", label: "Dashboard", end: true },
    { to: "/professor/analytics", label: "Analytics" },
  ],
};

const linkClass = ({ isActive }) =>
  `rounded-sm px-3 py-2 font-semibold ${isActive ? "bg-marigold text-ink" : "text-chalk hover:bg-accent-dark"}`;

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <>
      <header className="bg-accent text-chalk">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 gap-y-2 md:gap-x-6 px-4 py-3">
          <Logo />

          <nav className="order-last flex w-full gap-1 md:order-none md:w-auto">
            {links[user.role].map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} className={linkClass}>
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <span className="hidden sm:inline">{user.name}</span>
            <Button onClick={logout} className="border-2 border-chalk">
              Log out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10">
        <Outlet />
      </main>
      <Toaster />
    </>
  );
}
