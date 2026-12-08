import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cisScanResultsAggregatedByChecksFilterCriteriaSchema,
  type CisScanResultsAggregatedByChecksFilterCriteria,
} from "./cis-scan-results-aggregated-by-checks-filter-criteria.js";
import {
  sortByCisScanResultCheckListRequestSchema,
  type SortByCisScanResultCheckListRequest,
} from "./sort-by-cis-scan-result-check-list-request.js";
import { sortOrderSchema, type SortOrder } from "./sort-order.js";

export type CisScanResultCheckListRequest = {
  /** The scan ARN. */
  scanArn: string;
  filterCriteria?: CisScanResultsAggregatedByChecksFilterCriteria;
  /** The sort by order. */
  sortBy?: SortByCisScanResultCheckListRequest;
  /** The sort order. */
  sortOrder?: SortOrder;
  /**
   * The pagination token from a previous request that's used to retrieve the next page of results.
   */
  nextToken?: string;
  /**
   * The maximum number of scan results aggregated by checks to be returned in a single page of
   * results.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisScanResultCheckListRequestSchema: Schema<CisScanResultCheckListRequest> =
  s.object<CisScanResultCheckListRequest>(
    {
      scanArn: s.string(),
      filterCriteria: s.optional(s.lazy(() => cisScanResultsAggregatedByChecksFilterCriteriaSchema)),
      sortBy: s.optional(s.lazy(() => sortByCisScanResultCheckListRequestSchema)),
      sortOrder: s.optional(s.lazy(() => sortOrderSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
