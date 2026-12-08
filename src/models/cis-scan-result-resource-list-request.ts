import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cisScanResultsAggregatedByTargetResourceFilterCriteriaSchema,
  type CisScanResultsAggregatedByTargetResourceFilterCriteria,
} from "./cis-scan-results-aggregated-by-target-resource-filter-criteria.js";
import {
  sortByCisScanResultResourceListRequestSchema,
  type SortByCisScanResultResourceListRequest,
} from "./sort-by-cis-scan-result-resource-list-request.js";
import { sortOrderSchema, type SortOrder } from "./sort-order.js";

export type CisScanResultResourceListRequest = {
  /** The scan ARN. */
  scanArn: string;
  filterCriteria?: CisScanResultsAggregatedByTargetResourceFilterCriteria;
  /** The sort by order. */
  sortBy?: SortByCisScanResultResourceListRequest;
  /** The sort order. */
  sortOrder?: SortOrder;
  /**
   * The pagination token from a previous request that's used to retrieve the next page of results.
   */
  nextToken?: string;
  /**
   * The maximum number of scan results aggregated by a target resource to be returned in a single
   * page of results.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisScanResultResourceListRequestSchema: Schema<CisScanResultResourceListRequest> =
  s.object<CisScanResultResourceListRequest>(
    {
      scanArn: s.string(),
      filterCriteria: s.optional(s.lazy(() => cisScanResultsAggregatedByTargetResourceFilterCriteriaSchema)),
      sortBy: s.optional(s.lazy(() => sortByCisScanResultResourceListRequestSchema)),
      sortOrder: s.optional(s.lazy(() => sortOrderSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
