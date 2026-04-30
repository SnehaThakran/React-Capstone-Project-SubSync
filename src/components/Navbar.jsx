import { NavLink } from "react-router-dom";

export default function Navbar({ theme, toggleTheme }) {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-left">
          <div className="logo-mark">✦</div>
          <div className="header-brand">
            <h1 className="app-title">Sub<span>Sync</span></h1>
            <p className="app-subtitle">Personal Subscription Registry</p>
          </div>
        </div>

        <nav className="main-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-link nav-link-active" : "nav-link"
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/analytics"
            className={({ isActive }) =>
              isActive ? "nav-link nav-link-active" : "nav-link"
            }
          >
            Analytics
          </NavLink>
          <NavLink
            to="/converter"
            className={({ isActive }) =>
              isActive ? "nav-link nav-link-active" : "nav-link"
            }
          >
            Converter
          </NavLink>
        </nav>

        <div className="header-right">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            title={theme === "light" ? "Switch to dark" : "Switch to light"}
            aria-label="Toggle theme"
          >
            {theme === "light" ? "🌞" : "🌝"}
          </button>
        </div>
      </div>
    </header>
  );
}