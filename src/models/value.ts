import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The value of the CIS finding status filter. */
export const Value = {
  Passed: "PASSED",
  Failed: "FAILED",
  Skipped: "SKIPPED",
} as const;
export type Value = (typeof Value)[keyof typeof Value] | (string & {});

export const valueSchema: EnumSchema<Value> = s.enumOf<Value>(Value);
