import { Bell, Cloud, Command, Search } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useLiveQuery } from "dexie-react-hooks";
import { getNavigationItem } from "@/app/navigation/navigation-config";
import { db } from "@/platform/database/database";
import { DEFAULT_USER_ID } from "@/platform/database/entities";
import { useAppStore } from "@/platform/state/app-store";

export function AppHeader() {
  const { pathname } = useLocation();
  const current = getNavigationItem(pathname);
  const setCommandOpen = useAppStore((state) => state.setCommandPaletteOpen);
  const setNotificationsOpen = useAppStore(
    (state) => state.setNotificationCenterOpen
  );
  const unreadCount = useLiveQuery(
    () =>
      db.notifications
        .where("userId")
        .equals(DEFAULT_USER_ID)
        .filter((notification) => notification.readAt === undefined)
        .count(),
    [],
    0
  );

  return (
    <header className="app-header">
      <div className="app-header-title">
        <p className="eyebrow">PROJECT ASCENSION OS</p>
        <h1>{current?.label ?? "Command Center"}</h1>
      </div>

      <button
        className="global-search"
        onClick={() => setCommandOpen(true)}
        type="button"
      >
        <Search />
        <span>Search or run a command</span>
        <kbd>
          <Command />
          K
        </kbd>
      </button>

      <div className="header-actions">
        <span className="sync-status" title="All local changes are saved">
          <Cloud />
          <span>Saved locally</span>
        </span>
        <button
          aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
          className="icon-button notification-button"
          onClick={() => setNotificationsOpen(true)}
          type="button"
        >
          <Bell />
          {unreadCount > 0 ? <span>{unreadCount}</span> : null}
        </button>
      </div>
    </header>
  );
}

