import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The monthly schedule's day. */
export const DayMonthlySchedule = {
  Sun: "SUN",
  Mon: "MON",
  Tue: "TUE",
  Wed: "WED",
  Thu: "THU",
  Fri: "FRI",
  Sat: "SAT",
} as const;
export type DayMonthlySchedule = (typeof DayMonthlySchedule)[keyof typeof DayMonthlySchedule] | (string & {});

export const dayMonthlyScheduleSchema: EnumSchema<DayMonthlySchedule> =
  s.enumOf<DayMonthlySchedule>(DayMonthlySchedule);
