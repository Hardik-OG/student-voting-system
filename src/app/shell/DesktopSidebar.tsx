import { ChevronLeft, ChevronRight } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/platform/database/database";
import { DEFAULT_USER_ID } from "@/platform/database/entities";
import { useAppStore } from "@/platform/state/app-store";
import {
  navigationGroups,
  utilityNavigation
} from "@/app/navigation/navigation-config";
import { cn } from "@/shared/lib/cn";

export function DesktopSidebar() {
  const collapsed = useAppStore((state) => state.sidebarCollapsed);
  const toggleSidebar = useAppStore((state) => state.toggleSidebar);
  const profile = useLiveQuery(() => db.profiles.get(DEFAULT_USER_ID), []);

  return (
    <aside className={cn("desktop-sidebar", collapsed && "sidebar-collapsed")}>
      <div className="sidebar-brand">
        <span className="brand-mark">A</span>
        {!collapsed ? (
          <span className="brand-copy">
            <strong>ASCENSION</strong>
            <small>OPERATING SYSTEM</small>
          </span>
        ) : null}
      </div>

      <nav aria-label="Primary navigation" className="sidebar-navigation">
        {navigationGroups.map((group) => (
          <div className="sidebar-group" key={group.label}>
            {!collapsed ? <p>{group.label}</p> : null}
            {group.items.map((item) => (
              <NavLink
                aria-label={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  cn("sidebar-link", isActive && "sidebar-link-active")
                }
                end={item.path === "/"}
                key={item.path}
                title={collapsed ? item.label : undefined}
                to={item.path}
              >
                <item.icon className="sidebar-icon" />
                {!collapsed ? <span>{item.label}</span> : null}
                {item.phase > 1 && !collapsed ? (
                  <span className="phase-pill">V{item.phase}</span>
                ) : null}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        {utilityNavigation.map((item) => (
          <NavLink
            aria-label={collapsed ? item.label : undefined}
            className={({ isActive }) =>
              cn("sidebar-link", isActive && "sidebar-link-active")
            }
            key={item.path}
            title={collapsed ? item.label : undefined}
            to={item.path}
          >
            <item.icon className="sidebar-icon" />
            {!collapsed ? <span>{item.label}</span> : null}
          </NavLink>
        ))}
        <div className="sidebar-profile">
          <span className="avatar">
            {profile?.displayName.slice(0, 1).toUpperCase() ?? "A"}
          </span>
          {!collapsed ? (
            <span className="sidebar-profile-copy">
              <strong>{profile?.displayName ?? "Ascendant"}</strong>
              <small>Level {profile?.level ?? 1}</small>
            </span>
          ) : null}
        </div>
        <button
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="sidebar-collapse-button"
          onClick={toggleSidebar}
          type="button"
        >
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </button>
      </div>
    </aside>
  );
}

