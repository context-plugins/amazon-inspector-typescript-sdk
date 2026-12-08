import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the target resource. */
export const TargetStatusReason = {
  ScanInProgress: "SCAN_IN_PROGRESS",
  UnsupportedOs: "UNSUPPORTED_OS",
  SsmUnmanaged: "SSM_UNMANAGED",
} as const;
export type TargetStatusReason = (typeof TargetStatusReason)[keyof typeof TargetStatusReason] | (string & {});

export const targetStatusReasonSchema: EnumSchema<TargetStatusReason> =
  s.enumOf<TargetStatusReason>(TargetStatusReason);
