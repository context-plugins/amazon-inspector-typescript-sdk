import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The value of the CIS target status reason filter. */
export const ValueCisTargetStatusReasonFilter = {
  ScanInProgress: "SCAN_IN_PROGRESS",
  UnsupportedOs: "UNSUPPORTED_OS",
  SsmUnmanaged: "SSM_UNMANAGED",
} as const;
export type ValueCisTargetStatusReasonFilter =
  | (typeof ValueCisTargetStatusReasonFilter)[keyof typeof ValueCisTargetStatusReasonFilter]
  | (string & {});

export const valueCisTargetStatusReasonFilterSchema: EnumSchema<ValueCisTargetStatusReasonFilter> =
  s.enumOf<ValueCisTargetStatusReasonFilter>(ValueCisTargetStatusReasonFilter);
