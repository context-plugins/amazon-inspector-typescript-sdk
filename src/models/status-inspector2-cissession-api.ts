import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the CIS session message. */
export const StatusInspector2CissessionApi = {
  Failed: "FAILED",
  Passed: "PASSED",
  NotEvaluated: "NOT_EVALUATED",
  Informational: "INFORMATIONAL",
  Unknown: "UNKNOWN",
  NotApplicable: "NOT_APPLICABLE",
  Error: "ERROR",
} as const;
export type StatusInspector2CissessionApi =
  | (typeof StatusInspector2CissessionApi)[keyof typeof StatusInspector2CissessionApi]
  | (string & {});

export const statusInspector2CissessionApiSchema: EnumSchema<StatusInspector2CissessionApi> =
  s.enumOf<StatusInspector2CissessionApi>(StatusInspector2CissessionApi);
