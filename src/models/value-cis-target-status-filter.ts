import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The value of the CIS target status filter. */
export const ValueCisTargetStatusFilter = {
  TimedOut: "TIMED_OUT",
  Cancelled: "CANCELLED",
  Completed: "COMPLETED",
} as const;
export type ValueCisTargetStatusFilter =
  | (typeof ValueCisTargetStatusFilter)[keyof typeof ValueCisTargetStatusFilter]
  | (string & {});

export const valueCisTargetStatusFilterSchema: EnumSchema<ValueCisTargetStatusFilter> =
  s.enumOf<ValueCisTargetStatusFilter>(ValueCisTargetStatusFilter);
