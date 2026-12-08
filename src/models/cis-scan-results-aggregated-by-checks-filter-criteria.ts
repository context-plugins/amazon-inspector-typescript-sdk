import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cisNumberFilterSchema, type CisNumberFilter } from "./cis-number-filter.js";
import { cisSecurityLevelFilterSchema, type CisSecurityLevelFilter } from "./cis-security-level-filter.js";
import { cisStringFilterSchema, type CisStringFilter } from "./cis-string-filter.js";

export type CisScanResultsAggregatedByChecksFilterCriteria = {
  /** The criteria's account ID filters. */
  accountIdFilters?: CisStringFilter[];
  /** The criteria's check ID filters. */
  checkIdFilters?: CisStringFilter[];
  /** The criteria's title filters. */
  titleFilters?: CisStringFilter[];
  /** The criteria's platform filters. */
  platformFilters?: CisStringFilter[];
  /** The criteria's failed resources filters. */
  failedResourcesFilters?: CisNumberFilter[];
  /** The criteria's security level filters. */
  securityLevelFilters?: CisSecurityLevelFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisScanResultsAggregatedByChecksFilterCriteriaSchema: Schema<CisScanResultsAggregatedByChecksFilterCriteria> =
  s.object<CisScanResultsAggregatedByChecksFilterCriteria>(
    {
      accountIdFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
      checkIdFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
      titleFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
      platformFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
      failedResourcesFilters: s.optional(s.array(s.lazy(() => cisNumberFilterSchema))),
      securityLevelFilters: s.optional(s.array(s.lazy(() => cisSecurityLevelFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
