import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The CIS scans sort by order. */
export const SortByCisScanListRequest = {
  Status: "STATUS",
  ScheduledBy: "SCHEDULED_BY",
  ScanStartDate: "SCAN_START_DATE",
  FailedChecks: "FAILED_CHECKS",
} as const;
export type SortByCisScanListRequest =
  | (typeof SortByCisScanListRequest)[keyof typeof SortByCisScanListRequest]
  | (string & {});

export const sortByCisScanListRequestSchema: EnumSchema<SortByCisScanListRequest> =
  s.enumOf<SortByCisScanListRequest>(SortByCisScanListRequest);
