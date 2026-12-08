import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cisDateFilterSchema, type CisDateFilter } from "./cis-date-filter.js";
import { cisNumberFilterSchema, type CisNumberFilter } from "./cis-number-filter.js";
import { cisScanStatusFilterSchema, type CisScanStatusFilter } from "./cis-scan-status-filter.js";
import { cisStringFilterSchema, type CisStringFilter } from "./cis-string-filter.js";
import { tagFilterSchema, type TagFilter } from "./tag-filter.js";

export type ListCisScansFilterCriteria = {
  /** The list of scan name filters. */
  scanNameFilters?: CisStringFilter[];
  /** The list of target resource tag filters. */
  targetResourceTagFilters?: TagFilter[];
  /** The list of target resource ID filters. */
  targetResourceIdFilters?: CisStringFilter[];
  /** The list of scan status filters. */
  scanStatusFilters?: CisScanStatusFilter[];
  /** The list of scan at filters. */
  scanAtFilters?: CisDateFilter[];
  /** The list of scan configuration ARN filters. */
  scanConfigurationArnFilters?: CisStringFilter[];
  /** The list of scan ARN filters. */
  scanArnFilters?: CisStringFilter[];
  /** The list of scheduled by filters. */
  scheduledByFilters?: CisStringFilter[];
  /** The list of failed checks filters. */
  failedChecksFilters?: CisNumberFilter[];
  /** The list of target account ID filters. */
  targetAccountIdFilters?: CisStringFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCisScansFilterCriteriaSchema: Schema<ListCisScansFilterCriteria> =
  s.object<ListCisScansFilterCriteria>(
    {
      scanNameFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
      targetResourceTagFilters: s.optional(s.array(s.lazy(() => tagFilterSchema))),
      targetResourceIdFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
      scanStatusFilters: s.optional(s.array(s.lazy(() => cisScanStatusFilterSchema))),
      scanAtFilters: s.optional(s.array(s.lazy(() => cisDateFilterSchema))),
      scanConfigurationArnFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
      scanArnFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
      scheduledByFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
      failedChecksFilters: s.optional(s.array(s.lazy(() => cisNumberFilterSchema))),
      targetAccountIdFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
