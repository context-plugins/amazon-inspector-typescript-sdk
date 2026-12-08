import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Day = {
  Sun: "SUN",
  Mon: "MON",
  Tue: "TUE",
  Wed: "WED",
  Thu: "THU",
  Fri: "FRI",
  Sat: "SAT",
} as const;
export type Day = (typeof Day)[keyof typeof Day] | (string & {});

export const daySchema: EnumSchema<Day> = s.enumOf<Day>(Day);
