import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The filter value. */
export const ValueCisScanStatusFilter = {
  Failed: "FAILED",
  Completed: "COMPLETED",
  Cancelled: "CANCELLED",
  InProgress: "IN_PROGRESS",
} as const;
export type ValueCisScanStatusFilter =
  | (typeof ValueCisScanStatusFilter)[keyof typeof ValueCisScanStatusFilter]
  | (string & {});

export const valueCisScanStatusFilterSchema: EnumSchema<ValueCisScanStatusFilter> =
  s.enumOf<ValueCisScanStatusFilter>(ValueCisScanStatusFilter);
