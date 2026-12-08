import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { daySchema, type Day } from "./day.js";
import { timeSchema, type Time } from "./time.js";

export type WeeklySchedule = {
  startTime: Time;
  /** The weekly schedule's days. */
  days: Day[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const weeklyScheduleSchema: Schema<WeeklySchedule> = s.object<WeeklySchedule>(
  {
    startTime: timeSchema,
    days: s.array(s.lazy(() => daySchema)),
  },
  { additionalProperties: s.json() },
);
