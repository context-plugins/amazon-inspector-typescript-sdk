import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the target resource. */
export const TargetStatus = {
  TimedOut: "TIMED_OUT",
  Cancelled: "CANCELLED",
  Completed: "COMPLETED",
} as const;
export type TargetStatus = (typeof TargetStatus)[keyof typeof TargetStatus] | (string & {});

export const targetStatusSchema: EnumSchema<TargetStatus> = s.enumOf<TargetStatus>(TargetStatus);
