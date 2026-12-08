import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The sort by order. */
export const SortByCisScanResultResourceListRequest = {
  ResourceId: "RESOURCE_ID",
  FailedCounts: "FAILED_COUNTS",
  AccountId: "ACCOUNT_ID",
  Platform: "PLATFORM",
  TargetStatus: "TARGET_STATUS",
  TargetStatusReason: "TARGET_STATUS_REASON",
} as const;
export type SortByCisScanResultResourceListRequest =
  | (typeof SortByCisScanResultResourceListRequest)[keyof typeof SortByCisScanResultResourceListRequest]
  | (string & {});

export const sortByCisScanResultResourceListRequestSchema: EnumSchema<SortByCisScanResultResourceListRequest> =
  s.enumOf<SortByCisScanResultResourceListRequest>(SortByCisScanResultResourceListRequest);
