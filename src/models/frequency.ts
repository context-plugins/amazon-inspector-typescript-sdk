import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The frequency at which periodic scans are performed (such as weekly or monthly). If you don't
 * provide the frequencyExpression Amazon Inspector chooses day for the scan to run. If you provide
 * the frequencyExpression, the schedule must match the specified frequency.
 */
export const Frequency = {
  Weekly: "WEEKLY",
  Monthly: "MONTHLY",
  Never: "NEVER",
} as const;
export type Frequency = (typeof Frequency)[keyof typeof Frequency] | (string & {});

export const frequencySchema: EnumSchema<Frequency> = s.enumOf<Frequency>(Frequency);
