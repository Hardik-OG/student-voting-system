import Dexie, { type EntityTable } from "dexie";
import { getDayKey } from "@/shared/lib/date";
import {
  DEFAULT_SETTINGS_ID,
  DEFAULT_USER_ID,
  type ActivityEntry,
  type AppNotification,
  type DailyTask,
  type DashboardLayout,
  type DomainEvent,
  type UserProfile,
  type UserSettings,
  type WeightRecord
} from "./entities";

const now = new Date().toISOString();

class AscensionDatabase extends Dexie {
  profiles!: EntityTable<UserProfile, "id">;
  userSettings!: EntityTable<UserSettings, "id">;
  notifications!: EntityTable<AppNotification, "id">;
  dailyTasks!: EntityTable<DailyTask, "id">;
  activities!: EntityTable<ActivityEntry, "id">;
  weightRecords!: EntityTable<WeightRecord, "id">;
  dashboardLayouts!: EntityTable<DashboardLayout, "id">;
  domainEvents!: EntityTable<DomainEvent, "id">;

  constructor() {
    super("project-ascension-os");

    this.version(1).stores({
      profiles: "id, updatedAt",
      userSettings: "id, userId, updatedAt",
      notifications:
        "id, userId, category, priority, createdAt, readAt, [userId+readAt]",
      dailyTasks:
        "id, userId, dayKey, category, completedAt, [userId+dayKey]",
      activities: "id, userId, type, occurredAt, dayKey, [userId+occurredAt]",
      weightRecords:
        "id, userId, recordedAt, dayKey, [userId+recordedAt], [userId+dayKey]",
      dashboardLayouts: "id, userId, isDefault, updatedAt",
      domainEvents:
        "id, userId, eventType, aggregateId, sourceModule, occurredAt, dayKey, [userId+occurredAt]"
    });

    this.on("populate", (transaction) => {
      const dayKey = getDayKey();

      void transaction.table<UserProfile>("profiles").add({
        id: DEFAULT_USER_ID,
        displayName: "Ascendant",
        email: "",
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        unitSystem: "metric",
        level: 1,
        currentXp: 0,
        nextLevelXp: 500,
        createdAt: now,
        updatedAt: now,
        revision: 0
      });

      void transaction.table<UserSettings>("userSettings").add({
        id: DEFAULT_SETTINGS_ID,
        userId: DEFAULT_USER_ID,
        theme: "dark",
        surface: "glass",
        reducedMotion: false,
        compactMode: false,
        highContrast: false,
        notificationsEnabled: true,
        workoutReminders: true,
        habitReminders: true,
        coachPrompts: true,
        quietHoursStart: "22:00",
        quietHoursEnd: "07:00",
        updatedAt: now,
        revision: 0
      });

      void transaction.table<DailyTask>("dailyTasks").bulkAdd([
        {
          id: "onboarding-profile",
          userId: DEFAULT_USER_ID,
          dayKey,
          title: "Personalize your profile",
          category: "onboarding",
          period: "anytime",
          priority: "high",
          createdAt: now,
          updatedAt: now
        },
        {
          id: "onboarding-weight",
          userId: DEFAULT_USER_ID,
          dayKey,
          title: "Log your starting weight",
          category: "body",
          period: "morning",
          priority: "normal",
          createdAt: now,
          updatedAt: now
        },
        {
          id: "onboarding-goal",
          userId: DEFAULT_USER_ID,
          dayKey,
          title: "Define your first transformation goal",
          category: "onboarding",
          period: "evening",
          priority: "normal",
          createdAt: now,
          updatedAt: now
        }
      ]);

      void transaction.table<AppNotification>("notifications").add({
        id: "welcome-notification",
        userId: DEFAULT_USER_ID,
        title: "Your system is ready",
        message:
          "Complete the onboarding tasks to establish your first baseline.",
        category: "system",
        priority: "normal",
        actionPath: "/profile",
        createdAt: now
      });

      void transaction.table<ActivityEntry>("activities").add({
        id: "profile-created-activity",
        userId: DEFAULT_USER_ID,
        type: "profile-created",
        title: "Ascension profile created",
        detail: "Your private, offline-first workspace is ready.",
        occurredAt: now,
        dayKey
      });

      void transaction.table<DashboardLayout>("dashboardLayouts").add({
        id: "default-dashboard-layout",
        userId: DEFAULT_USER_ID,
        name: "Daily Command",
        isDefault: true,
        widgetOrder: [
          "tasks",
          "coach",
          "goals",
          "prs",
          "predictions",
          "analytics",
          "quick-actions",
          "activity"
        ],
        hiddenWidgetIds: [],
        updatedAt: now,
        revision: 0
      });
    });
  }
}

export const db = new AscensionDatabase();

export async function initializeDatabase(): Promise<void> {
  if (!db.isOpen()) {
    await db.open();
  }
}

