import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status. */
export const StatusGetCisScanReportResponse = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  InProgress: "IN_PROGRESS",
} as const;
export type StatusGetCisScanReportResponse =
  | (typeof StatusGetCisScanReportResponse)[keyof typeof StatusGetCisScanReportResponse]
  | (string & {});

export const statusGetCisScanReportResponseSchema: EnumSchema<StatusGetCisScanReportResponse> =
  s.enumOf<StatusGetCisScanReportResponse>(StatusGetCisScanReportResponse);
