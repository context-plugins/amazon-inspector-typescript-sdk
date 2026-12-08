import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dailyScheduleSchema, type DailySchedule } from "./daily-schedule.js";
import { monthlyScheduleSchema, type MonthlySchedule } from "./monthly-schedule.js";
import { weeklyScheduleSchema, type WeeklySchedule } from "./weekly-schedule.js";

/** Exactly one member is set. */
export type Schedule = {
  oneTime?: Record<string, unknown>;
  daily?: DailySchedule;
  weekly?: WeeklySchedule;
  monthly?: MonthlySchedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleSchema: Schema<Schedule> = s.object<Schedule>(
  {
    oneTime: s.optional(s.record(s.string(), s.unknown())),
    daily: s.optional(s.lazy(() => dailyScheduleSchema)),
    weekly: s.optional(s.lazy(() => weeklyScheduleSchema)),
    monthly: s.optional(s.lazy(() => monthlyScheduleSchema)),
  },
  { additionalProperties: s.json() },
);
