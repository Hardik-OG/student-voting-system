import { db } from "./database";
import {
  DEFAULT_SETTINGS_ID,
  DEFAULT_USER_ID,
  activityEntrySchema,
  dailyTaskSchema,
  userProfileSchema,
  userSettingsSchema,
  weightRecordSchema,
  type UserProfile,
  type UserSettings
} from "./entities";
import { getDayKey } from "@/shared/lib/date";

export async function updateProfile(
  input: Pick<UserProfile, "displayName" | "email" | "timezone" | "unitSystem">
): Promise<void> {
  const current = await db.profiles.get(DEFAULT_USER_ID);
  if (!current) {
    throw new Error("The local profile could not be found.");
  }

  const updated = userProfileSchema.parse({
    ...current,
    ...input,
    updatedAt: new Date().toISOString(),
    revision: current.revision + 1
  });

  await db.profiles.put(updated);
}

export async function updateSettings(
  patch: Partial<
    Omit<UserSettings, "id" | "userId" | "updatedAt" | "revision">
  >
): Promise<void> {
  const current = await db.userSettings.get(DEFAULT_SETTINGS_ID);
  if (!current) {
    throw new Error("The local settings record could not be found.");
  }

  const updated = userSettingsSchema.parse({
    ...current,
    ...patch,
    updatedAt: new Date().toISOString(),
    revision: current.revision + 1
  });

  await db.userSettings.put(updated);
}

export async function toggleDailyTask(
  taskId: string,
  completed: boolean
): Promise<void> {
  const task = await db.dailyTasks.get(taskId);
  if (!task) {
    throw new Error("Task not found.");
  }

  const timestamp = new Date().toISOString();
  const updated = dailyTaskSchema.parse({
    ...task,
    completedAt: completed ? timestamp : undefined,
    updatedAt: timestamp
  });

  await db.transaction("rw", db.dailyTasks, db.activities, async () => {
    await db.dailyTasks.put(updated);
    if (completed) {
      await db.activities.add(
        activityEntrySchema.parse({
          id: crypto.randomUUID(),
          userId: DEFAULT_USER_ID,
          type: "task-completed",
          title: "Task completed",
          detail: task.title,
          occurredAt: timestamp,
          dayKey: getDayKey()
        })
      );
    }
  });
}

export async function addWeightRecord(
  value: number,
  unitSystem: UserProfile["unitSystem"]
): Promise<void> {
  const valueKg = unitSystem === "imperial" ? value * 0.45359237 : value;
  const timestamp = new Date().toISOString();
  const record = weightRecordSchema.parse({
    id: crypto.randomUUID(),
    userId: DEFAULT_USER_ID,
    valueKg,
    recordedAt: timestamp,
    dayKey: getDayKey(),
    createdAt: timestamp,
    updatedAt: timestamp
  });

  await db.transaction("rw", db.weightRecords, db.activities, async () => {
    await db.weightRecords.add(record);
    await db.activities.add(
      activityEntrySchema.parse({
        id: crypto.randomUUID(),
        userId: DEFAULT_USER_ID,
        type: "weight-recorded",
        title: "Weight recorded",
        detail: `${value.toFixed(1)} ${unitSystem === "imperial" ? "lb" : "kg"}`,
        occurredAt: timestamp,
        dayKey: getDayKey()
      })
    );
  });
}

export async function markNotificationRead(id: string): Promise<void> {
  await db.notifications.update(id, { readAt: new Date().toISOString() });
}

export async function markAllNotificationsRead(): Promise<void> {
  const unread = await db.notifications
    .where("userId")
    .equals(DEFAULT_USER_ID)
    .filter((notification) => notification.readAt === undefined)
    .toArray();

  const readAt = new Date().toISOString();
  await db.notifications.bulkUpdate(
    unread.map(({ id }) => ({ key: id, changes: { readAt } }))
  );
}
