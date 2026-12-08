import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The sort by order. */
export const SortByCisScanResultCheckListRequest = {
  CheckId: "CHECK_ID",
  Title: "TITLE",
  Platform: "PLATFORM",
  FailedCounts: "FAILED_COUNTS",
  SecurityLevel: "SECURITY_LEVEL",
} as const;
export type SortByCisScanResultCheckListRequest =
  | (typeof SortByCisScanResultCheckListRequest)[keyof typeof SortByCisScanResultCheckListRequest]
  | (string & {});

export const sortByCisScanResultCheckListRequestSchema: EnumSchema<SortByCisScanResultCheckListRequest> =
  s.enumOf<SortByCisScanResultCheckListRequest>(SortByCisScanResultCheckListRequest);
