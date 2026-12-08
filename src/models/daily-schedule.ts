import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeSchema, type Time } from "./time.js";

export type DailySchedule = {
  startTime: Time;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dailyScheduleSchema: Schema<DailySchedule> = s.object<DailySchedule>(
  {
    startTime: timeSchema,
  },
  { additionalProperties: s.json() },
);
