import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dayMonthlyScheduleSchema, type DayMonthlySchedule } from "./day-monthly-schedule.js";
import { timeSchema, type Time } from "./time.js";

export type MonthlySchedule = {
  startTime: Time;
  /** The monthly schedule's day. */
  day: DayMonthlySchedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monthlyScheduleSchema: Schema<MonthlySchedule> = s.object<MonthlySchedule>(
  {
    startTime: timeSchema,
    day: dayMonthlyScheduleSchema,
  },
  { additionalProperties: s.json() },
);
