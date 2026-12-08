import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The value of the CIS result status filter. */
export const ValueCisResultStatusFilter = {
  Passed: "PASSED",
  Failed: "FAILED",
  Skipped: "SKIPPED",
} as const;
export type ValueCisResultStatusFilter =
  | (typeof ValueCisResultStatusFilter)[keyof typeof ValueCisResultStatusFilter]
  | (string & {});

export const valueCisResultStatusFilterSchema: EnumSchema<ValueCisResultStatusFilter> =
  s.enumOf<ValueCisResultStatusFilter>(ValueCisResultStatusFilter);
