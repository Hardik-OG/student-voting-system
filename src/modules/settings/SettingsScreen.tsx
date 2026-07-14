import { useEffect, useState } from "react";
import {
  Bell,
  Check,
  Database,
  Eye,
  Moon,
  Palette,
  ShieldCheck,
  Smartphone,
  Sun
} from "lucide-react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/platform/database/database";
import {
  DEFAULT_SETTINGS_ID,
  type SurfaceMode,
  type ThemeMode,
  type UserSettings
} from "@/platform/database/entities";
import { updateSettings } from "@/platform/database/repositories";
import {
  Badge,
  Card,
  CardHeader,
  Skeleton,
  Switch
} from "@/design-system/components";

export function SettingsScreen() {
  const settings = useLiveQuery(
    () => db.userSettings.get(DEFAULT_SETTINGS_ID),
    []
  );
  const [storageUsage, setStorageUsage] = useState<{
    usage: number;
    quota: number;
  } | null>(null);

  useEffect(() => {
    if (!navigator.storage?.estimate) {
      return;
    }

    void navigator.storage.estimate().then((estimate) => {
      setStorageUsage({
        usage: estimate.usage ?? 0,
        quota: estimate.quota ?? 0
      });
    });
  }, []);

  if (!settings) {
    return (
      <div className="content-page">
        <Skeleton className="settings-card-skeleton" />
        <Skeleton className="settings-card-skeleton" />
      </div>
    );
  }

  return (
    <div className="content-page settings-page">
      <div className="page-intro">
        <div>
          <Badge tone="success">Saved automatically</Badge>
          <h2>System preferences</h2>
          <p>
            Configure appearance, attention rules, accessibility, and local
            data behavior.
          </p>
        </div>
        <span className="settings-device"><Smartphone /> This device</span>
      </div>

      <div className="settings-sections">
        <AppearanceSettings settings={settings} />
        <NotificationSettings settings={settings} />
        <AccessibilitySettings settings={settings} />

        <Card className="settings-section">
          <CardHeader
            action={<Badge>IndexedDB</Badge>}
            description="Version 1 keeps authoritative records on this device."
            eyebrow="Data"
            title="Storage and privacy"
          />
          <div className="storage-summary">
            <span className="settings-icon"><Database /></span>
            <span>
              <strong>
                {storageUsage
                  ? `${formatBytes(storageUsage.usage)} used`
                  : "Calculating storage"}
              </strong>
              <small>
                {storageUsage
                  ? `${formatBytes(storageUsage.quota)} available to this origin`
                  : "Browser quota information is not available yet."}
              </small>
            </span>
          </div>
          <div className="settings-notice">
            <ShieldCheck />
            <p>
              No health data is sent to a server in Version 1. Export, encrypted
              backup, and optional synchronization arrive in the durability phase.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

function AppearanceSettings({
  settings
}: {
  readonly settings: UserSettings;
}) {
  return (
    <Card className="settings-section">
      <CardHeader
        description="Semantic themes preserve contrast across every module."
        eyebrow="Appearance"
        title="Theme engine"
      />
      <div className="theme-options">
        <ThemeButton
          active={settings.theme === "light"}
          icon={<Sun />}
          label="Light"
          onClick={() => void saveTheme("light")}
        />
        <ThemeButton
          active={settings.theme === "dark"}
          icon={<Moon />}
          label="Dark"
          onClick={() => void saveTheme("dark")}
        />
        <ThemeButton
          active={settings.theme === "system"}
          icon={<Smartphone />}
          label="System"
          onClick={() => void saveTheme("system")}
        />
      </div>
      <div className="surface-options">
        <p>Surface treatment</p>
        <div className="segmented-control">
          {(["solid", "glass"] as const).map((surface) => (
            <button
              aria-pressed={settings.surface === surface}
              key={surface}
              onClick={() => void saveSurface(surface)}
              type="button"
            >
              {surface === "solid" ? <Palette /> : <Eye />}
              {surface === "solid" ? "Solid" : "Glass"}
            </button>
          ))}
        </div>
      </div>
    </Card>
  );
}

function NotificationSettings({
  settings
}: {
  readonly settings: UserSettings;
}) {
  return (
    <Card className="settings-section">
      <CardHeader
        description="Attention controls are explicit and quiet-hours aware."
        eyebrow="Attention"
        title="Notifications"
      />
      <div className="switch-list">
        <Switch
          checked={settings.notificationsEnabled}
          description="Master control for reminders and prompts."
          label="Enable notifications"
          onChange={(value) =>
            void updateSettings({ notificationsEnabled: value })
          }
        />
        <Switch
          checked={settings.workoutReminders}
          disabled={!settings.notificationsEnabled}
          label="Workout reminders"
          onChange={(value) => void updateSettings({ workoutReminders: value })}
        />
        <Switch
          checked={settings.habitReminders}
          disabled={!settings.notificationsEnabled}
          label="Habit reminders"
          onChange={(value) => void updateSettings({ habitReminders: value })}
        />
        <Switch
          checked={settings.coachPrompts}
          disabled={!settings.notificationsEnabled}
          label="Coach prompts"
          onChange={(value) => void updateSettings({ coachPrompts: value })}
        />
      </div>
      <div className="quiet-hours">
        <Bell />
        <span>
          <strong>Quiet hours</strong>
          <small>{settings.quietHoursStart}–{settings.quietHoursEnd}</small>
        </span>
      </div>
    </Card>
  );
}

function AccessibilitySettings({
  settings
}: {
  readonly settings: UserSettings;
}) {
  return (
    <Card className="settings-section">
      <CardHeader
        description="Reduce visual load without losing information."
        eyebrow="Accessibility"
        title="Display and motion"
      />
      <div className="switch-list">
        <Switch
          checked={settings.reducedMotion}
          description="Removes counting, decorative movement, and transforms."
          label="Reduced motion"
          onChange={(value) => void updateSettings({ reducedMotion: value })}
        />
        <Switch
          checked={settings.highContrast}
          label="Higher contrast"
          onChange={(value) => void updateSettings({ highContrast: value })}
        />
        <Switch
          checked={settings.compactMode}
          description="Reduces spacing on data-dense desktop screens."
          label="Compact density"
          onChange={(value) => void updateSettings({ compactMode: value })}
        />
      </div>
    </Card>
  );
}

function ThemeButton({
  active,
  icon,
  label,
  onClick
}: {
  readonly active: boolean;
  readonly icon: React.ReactNode;
  readonly label: string;
  readonly onClick: () => void;
}) {
  return (
    <button
      aria-pressed={active}
      className="theme-option"
      onClick={onClick}
      type="button"
    >
      <span>{icon}</span>
      <strong>{label}</strong>
      {active ? <Check /> : null}
    </button>
  );
}

async function saveTheme(theme: ThemeMode): Promise<void> {
  await updateSettings({ theme });
}

async function saveSurface(surface: SurfaceMode): Promise<void> {
  await updateSettings({ surface });
}

function formatBytes(bytes: number): string {
  if (!bytes) {
    return "0 B";
  }
  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(
    units.length - 1,
    Math.floor(Math.log(bytes) / Math.log(1024))
  );
  return `${(bytes / 1024 ** index).toFixed(index > 1 ? 1 : 0)} ${units[index]}`;
}

