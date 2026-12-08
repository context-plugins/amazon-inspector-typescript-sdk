import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the scan. */
export const StatusGetCodeSecurityScanResponse = {
  InProgress: "IN_PROGRESS",
  Successful: "SUCCESSFUL",
  Failed: "FAILED",
  Skipped: "SKIPPED",
} as const;
export type StatusGetCodeSecurityScanResponse =
  | (typeof StatusGetCodeSecurityScanResponse)[keyof typeof StatusGetCodeSecurityScanResponse]
  | (string & {});

export const statusGetCodeSecurityScanResponseSchema: EnumSchema<StatusGetCodeSecurityScanResponse> =
  s.enumOf<StatusGetCodeSecurityScanResponse>(StatusGetCodeSecurityScanResponse);
