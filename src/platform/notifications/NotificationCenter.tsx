import { Bell, CheckCheck, X } from "lucide-react";
import { useLiveQuery } from "dexie-react-hooks";
import { useNavigate } from "react-router-dom";
import { db } from "@/platform/database/database";
import { DEFAULT_USER_ID } from "@/platform/database/entities";
import {
  markAllNotificationsRead,
  markNotificationRead
} from "@/platform/database/repositories";
import { useAppStore } from "@/platform/state/app-store";
import { Badge, Button, EmptyState } from "@/design-system/components";
import { relativeTime } from "@/shared/lib/date";

export function NotificationCenter() {
  const open = useAppStore((state) => state.notificationCenterOpen);
  const setOpen = useAppStore((state) => state.setNotificationCenterOpen);
  const navigate = useNavigate();
  const notifications = useLiveQuery(
    () =>
      db.notifications
        .where("userId")
        .equals(DEFAULT_USER_ID)
        .reverse()
        .sortBy("createdAt"),
    [],
    []
  );

  if (!open) {
    return null;
  }

  const openNotification = async (id: string, actionPath?: string) => {
    await markNotificationRead(id);
    if (actionPath) {
      void navigate(actionPath);
      setOpen(false);
    }
  };

  return (
    <div className="overlay-root">
      <button
        aria-label="Close notification center"
        className="overlay-backdrop"
        onClick={() => setOpen(false)}
        type="button"
      />
      <aside
        aria-label="Notifications"
        aria-modal="true"
        className="notification-center"
        role="dialog"
      >
        <header>
          <div>
            <p className="eyebrow">Attention Center</p>
            <h2>Notifications</h2>
          </div>
          <button
            aria-label="Close notifications"
            className="icon-button"
            onClick={() => setOpen(false)}
            type="button"
          >
            <X />
          </button>
        </header>

        {notifications.length ? (
          <>
            <div className="notification-toolbar">
              <Button
                leadingIcon={<CheckCheck />}
                onClick={() => void markAllNotificationsRead()}
                size="sm"
                variant="ghost"
              >
                Mark all read
              </Button>
            </div>
            <div className="notification-list">
              {notifications.map((notification) => (
                <button
                  className="notification-item"
                  key={notification.id}
                  onClick={() =>
                    void openNotification(
                      notification.id,
                      notification.actionPath
                    )
                  }
                  type="button"
                >
                  <span className="notification-icon">
                    <Bell />
                  </span>
                  <span className="notification-copy">
                    <span>
                      <strong>{notification.title}</strong>
                      {!notification.readAt ? (
                        <Badge tone="primary">New</Badge>
                      ) : null}
                    </span>
                    <span>{notification.message}</span>
                    <small>{relativeTime(notification.createdAt)}</small>
                  </span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <EmptyState
            description="Important updates and reminders will appear here."
            icon={<Bell />}
            title="Your attention center is clear"
          />
        )}
      </aside>
    </div>
  );
}
