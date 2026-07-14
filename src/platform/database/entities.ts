import { z } from "zod";

export const DEFAULT_USER_ID = "local-primary-user";
export const DEFAULT_SETTINGS_ID = "local-primary-settings";

export const themeModeSchema = z.enum(["light", "dark", "system"]);
export type ThemeMode = z.infer<typeof themeModeSchema>;

export const surfaceModeSchema = z.enum(["solid", "glass"]);
export type SurfaceMode = z.infer<typeof surfaceModeSchema>;

export const unitSystemSchema = z.enum(["metric", "imperial"]);
export type UnitSystem = z.infer<typeof unitSystemSchema>;

const timestampSchema = z.iso.datetime();

export const userProfileSchema = z.object({
  id: z.string().min(1),
  displayName: z.string().trim().min(2).max(60),
  email: z.email().or(z.literal("")),
  timezone: z.string().min(1),
  unitSystem: unitSystemSchema,
  level: z.number().int().positive(),
  currentXp: z.number().int().nonnegative(),
  nextLevelXp: z.number().int().positive(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema,
  revision: z.number().int().nonnegative()
});
export type UserProfile = z.infer<typeof userProfileSchema>;

export const userSettingsSchema = z.object({
  id: z.string().min(1),
  userId: z.string().min(1),
  theme: themeModeSchema,
  surface: surfaceModeSchema,
  reducedMotion: z.boolean(),
  compactMode: z.boolean(),
  highContrast: z.boolean(),
  notificationsEnabled: z.boolean(),
  workoutReminders: z.boolean(),
  habitReminders: z.boolean(),
  coachPrompts: z.boolean(),
  quietHoursStart: z.string().regex(/^\d{2}:\d{2}$/),
  quietHoursEnd: z.string().regex(/^\d{2}:\d{2}$/),
  updatedAt: timestampSchema,
  revision: z.number().int().nonnegative()
});
export type UserSettings = z.infer<typeof userSettingsSchema>;

export const notificationSchema = z.object({
  id: z.string().min(1),
  userId: z.string().min(1),
  title: z.string().min(1).max(100),
  message: z.string().min(1).max(300),
  category: z.enum(["system", "workout", "habit", "coach", "achievement"]),
  priority: z.enum(["low", "normal", "high"]),
  actionPath: z.string().optional(),
  readAt: timestampSchema.optional(),
  createdAt: timestampSchema,
  expiresAt: timestampSchema.optional()
});
export type AppNotification = z.infer<typeof notificationSchema>;

export const dailyTaskSchema = z.object({
  id: z.string().min(1),
  userId: z.string().min(1),
  dayKey: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  title: z.string().min(1).max(100),
  category: z.enum(["onboarding", "fitness", "body", "habit", "recovery"]),
  period: z.enum(["morning", "afternoon", "evening", "anytime"]),
  priority: z.enum(["low", "normal", "high"]),
  completedAt: timestampSchema.optional(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema
});
export type DailyTask = z.infer<typeof dailyTaskSchema>;

export const activityEntrySchema = z.object({
  id: z.string().min(1),
  userId: z.string().min(1),
  type: z.enum([
    "profile-created",
    "task-completed",
    "settings-updated",
    "weight-recorded"
  ]),
  title: z.string().min(1),
  detail: z.string().min(1),
  occurredAt: timestampSchema,
  dayKey: z.string().regex(/^\d{4}-\d{2}-\d{2}$/)
});
export type ActivityEntry = z.infer<typeof activityEntrySchema>;

export const weightRecordSchema = z.object({
  id: z.string().min(1),
  userId: z.string().min(1),
  valueKg: z.number().positive().max(700),
  recordedAt: timestampSchema,
  dayKey: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  note: z.string().max(240).optional(),
  createdAt: timestampSchema,
  updatedAt: timestampSchema
});
export type WeightRecord = z.infer<typeof weightRecordSchema>;

export const dashboardLayoutSchema = z.object({
  id: z.string().min(1),
  userId: z.string().min(1),
  name: z.string().min(1),
  isDefault: z.boolean(),
  widgetOrder: z.array(z.string()),
  hiddenWidgetIds: z.array(z.string()),
  updatedAt: timestampSchema,
  revision: z.number().int().nonnegative()
});
export type DashboardLayout = z.infer<typeof dashboardLayoutSchema>;

export const domainEventSchema = z.object({
  id: z.string().min(1),
  userId: z.string().min(1),
  eventType: z.string().min(1),
  eventVersion: z.number().int().positive(),
  aggregateId: z.string().min(1),
  sourceModule: z.string().min(1),
  occurredAt: timestampSchema,
  dayKey: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  causationId: z.string().optional(),
  correlationId: z.string().optional(),
  payload: z.record(z.string(), z.unknown())
});
export type DomainEvent = z.infer<typeof domainEventSchema>;

