import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cisFindingStatusFilterSchema, type CisFindingStatusFilter } from "./cis-finding-status-filter.js";
import { cisSecurityLevelFilterSchema, type CisSecurityLevelFilter } from "./cis-security-level-filter.js";
import { cisStringFilterSchema, type CisStringFilter } from "./cis-string-filter.js";

export type CisScanResultDetailsFilterCriteria = {
  /** The criteria's finding status filters. */
  findingStatusFilters?: CisFindingStatusFilter[];
  /** The criteria's check ID filters. */
  checkIdFilters?: CisStringFilter[];
  /** The criteria's title filters. */
  titleFilters?: CisStringFilter[];
  /**
   * The criteria's security level filters. . Security level refers to the Benchmark levels that CIS
   * assigns to a profile.
   */
  securityLevelFilters?: CisSecurityLevelFilter[];
  /** The criteria's finding ARN filters. */
  findingArnFilters?: CisStringFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisScanResultDetailsFilterCriteriaSchema: Schema<CisScanResultDetailsFilterCriteria> =
  s.object<CisScanResultDetailsFilterCriteria>(
    {
      findingStatusFilters: s.optional(s.array(s.lazy(() => cisFindingStatusFilterSchema))),
      checkIdFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
      titleFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
      securityLevelFilters: s.optional(s.array(s.lazy(() => cisSecurityLevelFilterSchema))),
      findingArnFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
