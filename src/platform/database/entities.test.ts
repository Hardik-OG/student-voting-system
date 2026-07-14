import { describe, expect, it } from "vitest";
import {
  dailyTaskSchema,
  userProfileSchema,
  weightRecordSchema
} from "./entities";

describe("database entity schemas", () => {
  it("accepts a valid local profile", () => {
    const now = new Date().toISOString();
    const result = userProfileSchema.safeParse({
      id: "user-1",
      displayName: "Avery",
      email: "",
      timezone: "Asia/Calcutta",
      unitSystem: "metric",
      level: 1,
      currentXp: 0,
      nextLevelXp: 500,
      createdAt: now,
      updatedAt: now,
      revision: 0
    });

    expect(result.success).toBe(true);
  });

  it("rejects impossible body-weight values", () => {
    const now = new Date().toISOString();
    const result = weightRecordSchema.safeParse({
      id: "weight-1",
      userId: "user-1",
      valueKg: -10,
      recordedAt: now,
      dayKey: "2026-06-15",
      createdAt: now,
      updatedAt: now
    });

    expect(result.success).toBe(false);
  });

  it("requires normalized day keys for daily tasks", () => {
    const now = new Date().toISOString();
    const result = dailyTaskSchema.safeParse({
      id: "task-1",
      userId: "user-1",
      dayKey: "15/06/2026",
      title: "Complete check-in",
      category: "recovery",
      period: "morning",
      priority: "normal",
      createdAt: now,
      updatedAt: now
    });

    expect(result.success).toBe(false);
  });
});

