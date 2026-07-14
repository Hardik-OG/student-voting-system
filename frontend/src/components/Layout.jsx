import { Link, NavLink, Outlet } from "react-router-dom";
import { Moon, ShieldCheck, Sun, Vote } from "lucide-react";
import { Button } from "./Button.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export const Layout = () => {
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-ink-50 text-ink-950 dark:bg-ink-950 dark:text-ink-50">
      <header className="sticky top-0 z-40 border-b border-ink-200 bg-white/90 backdrop-blur dark:border-ink-800 dark:bg-ink-950/85">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-3">
            <img src="/college-logo.svg" alt="College logo" className="h-10 w-10 shrink-0 rounded-lg" />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-ink-950 dark:text-white">Student Voting System</p>
              <p className="truncate text-xs text-ink-500 dark:text-ink-400">College Election Portal</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            <NavLink
              to="/vote"
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? "bg-civic-100 text-civic-800 dark:bg-civic-900/50 dark:text-civic-100" : "text-ink-600 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800"}`
              }
            >
              Vote
            </NavLink>
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? "bg-civic-100 text-civic-800 dark:bg-civic-900/50 dark:text-civic-100" : "text-ink-600 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800"}`
              }
            >
              Admin
            </NavLink>
          </nav>
          <div className="flex items-center gap-2">
            <Button type="button" variant="secondary" size="sm" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            {isAuthenticated ? (
              <Button type="button" variant="ghost" size="sm" onClick={logout}>
                <ShieldCheck className="h-4 w-4" />
                Logout
              </Button>
            ) : (
              <Button as={Link} to="/vote" size="sm" className="hidden sm:inline-flex">
                <Vote className="h-4 w-4" />
                Vote
              </Button>
            )}
          </div>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
};
