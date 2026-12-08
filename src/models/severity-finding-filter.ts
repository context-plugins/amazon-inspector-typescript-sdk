import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SeverityFindingFilter = {
  Low: "Low",
  Medium: "Medium",
  High: "High",
  Informational: "Informational",
  Undefined: "Undefined",
} as const;
export type SeverityFindingFilter =
  | (typeof SeverityFindingFilter)[keyof typeof SeverityFindingFilter]
  | (string & {});

export const severityFindingFilterSchema: EnumSchema<SeverityFindingFilter> =
  s.enumOf<SeverityFindingFilter>(SeverityFindingFilter);
