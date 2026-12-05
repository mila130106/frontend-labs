import { NavLink, Outlet } from "react-router-dom";

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `btn btn-sm btn-ghost ${isActive ? "btn-active" : ""}`
      }
    >
      {children}
    </NavLink>
  );
}

export function AppLayout() {
  return (
    <div className="min-h-dvh bg-base-200 text-base-content">
      <header className="border-b border-base-300 bg-base-100">
        <div className="navbar mx-auto max-w-5xl px-4">
          <div className="flex-1">
            <NavLink to="/" className="text-lg font-semibold">
              Світлофор
            </NavLink>
          </div>
          <nav className="flex flex-wrap gap-1" aria-label="Основна навігація">
            <NavItem to="/traffic-light">Світлофор</NavItem>
            <NavItem to="/stats">Статистика</NavItem>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl p-4 sm:p-6">
        <Outlet />
      </main>
    </div>
  );
}