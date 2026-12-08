import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The finding severity. Values can be set to High, Medium, Low, and Informational. */
export const Severity = {
  Low: "Low",
  Medium: "Medium",
  High: "High",
  Informational: "Informational",
  Undefined: "Undefined",
} as const;
export type Severity = (typeof Severity)[keyof typeof Severity] | (string & {});

export const severitySchema: EnumSchema<Severity> = s.enumOf<Severity>(Severity);
