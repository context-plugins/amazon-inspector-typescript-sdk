import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the initiated scan. */
export const StatusStartCodeSecurityScanResponse = {
  InProgress: "IN_PROGRESS",
  Successful: "SUCCESSFUL",
  Failed: "FAILED",
  Skipped: "SKIPPED",
} as const;
export type StatusStartCodeSecurityScanResponse =
  | (typeof StatusStartCodeSecurityScanResponse)[keyof typeof StatusStartCodeSecurityScanResponse]
  | (string & {});

export const statusStartCodeSecurityScanResponseSchema: EnumSchema<StatusStartCodeSecurityScanResponse> =
  s.enumOf<StatusStartCodeSecurityScanResponse>(StatusStartCodeSecurityScanResponse);
