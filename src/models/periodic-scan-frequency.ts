import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The frequency at which periodic scans are performed. */
export const PeriodicScanFrequency = {
  Weekly: "WEEKLY",
  Monthly: "MONTHLY",
  Never: "NEVER",
} as const;
export type PeriodicScanFrequency =
  | (typeof PeriodicScanFrequency)[keyof typeof PeriodicScanFrequency]
  | (string & {});

export const periodicScanFrequencySchema: EnumSchema<PeriodicScanFrequency> =
  s.enumOf<PeriodicScanFrequency>(PeriodicScanFrequency);
