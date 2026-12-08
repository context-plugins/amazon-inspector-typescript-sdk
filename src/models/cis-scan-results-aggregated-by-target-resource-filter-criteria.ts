import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cisNumberFilterSchema, type CisNumberFilter } from "./cis-number-filter.js";
import { cisResultStatusFilterSchema, type CisResultStatusFilter } from "./cis-result-status-filter.js";
import { cisStringFilterSchema, type CisStringFilter } from "./cis-string-filter.js";
import { cisTargetStatusFilterSchema, type CisTargetStatusFilter } from "./cis-target-status-filter.js";
import {
  cisTargetStatusReasonFilterSchema,
  type CisTargetStatusReasonFilter,
} from "./cis-target-status-reason-filter.js";
import { tagFilterSchema, type TagFilter } from "./tag-filter.js";

export type CisScanResultsAggregatedByTargetResourceFilterCriteria = {
  /** The criteria's account ID filters. */
  accountIdFilters?: CisStringFilter[];
  /** The criteria's status filter. */
  statusFilters?: CisResultStatusFilter[];
  /** The criteria's check ID filters. */
  checkIdFilters?: CisStringFilter[];
  /** The criteria's target resource ID filters. */
  targetResourceIdFilters?: CisStringFilter[];
  /** The criteria's target resource tag filters. */
  targetResourceTagFilters?: TagFilter[];
  /** The criteria's platform filters. */
  platformFilters?: CisStringFilter[];
  /** The criteria's target status filters. */
  targetStatusFilters?: CisTargetStatusFilter[];
  /** The criteria's target status reason filters. */
  targetStatusReasonFilters?: CisTargetStatusReasonFilter[];
  /** The criteria's failed checks filters. */
  failedChecksFilters?: CisNumberFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisScanResultsAggregatedByTargetResourceFilterCriteriaSchema: Schema<CisScanResultsAggregatedByTargetResourceFilterCriteria> =
  s.object<CisScanResultsAggregatedByTargetResourceFilterCriteria>(
    {
      accountIdFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
      statusFilters: s.optional(s.array(s.lazy(() => cisResultStatusFilterSchema))),
      checkIdFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
      targetResourceIdFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
      targetResourceTagFilters: s.optional(s.array(s.lazy(() => tagFilterSchema))),
      platformFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
      targetStatusFilters: s.optional(s.array(s.lazy(() => cisTargetStatusFilterSchema))),
      targetStatusReasonFilters: s.optional(s.array(s.lazy(() => cisTargetStatusReasonFilterSchema))),
      failedChecksFilters: s.optional(s.array(s.lazy(() => cisNumberFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
