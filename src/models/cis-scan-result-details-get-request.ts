import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cisScanResultDetailsFilterCriteriaSchema,
  type CisScanResultDetailsFilterCriteria,
} from "./cis-scan-result-details-filter-criteria.js";
import { sortBySchema, type SortBy } from "./sort-by.js";
import { sortOrderSchema, type SortOrder } from "./sort-order.js";

export type CisScanResultDetailsGetRequest = {
  /** The scan ARN. */
  scanArn: string;
  /** The target resource ID. */
  targetResourceId: string;
  /** The account ID. */
  accountId: string;
  filterCriteria?: CisScanResultDetailsFilterCriteria;
  /** The sort by order. */
  sortBy?: SortBy;
  /** The sort order. */
  sortOrder?: SortOrder;
  /**
   * The pagination token from a previous request that's used to retrieve the next page of results.
   */
  nextToken?: string;
  /** The maximum number of CIS scan result details to be returned in a single page of results. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisScanResultDetailsGetRequestSchema: Schema<CisScanResultDetailsGetRequest> =
  s.object<CisScanResultDetailsGetRequest>(
    {
      scanArn: s.string(),
      targetResourceId: s.string(),
      accountId: s.string(),
      filterCriteria: s.optional(s.lazy(() => cisScanResultDetailsFilterCriteriaSchema)),
      sortBy: s.optional(s.lazy(() => sortBySchema)),
      sortOrder: s.optional(s.lazy(() => sortOrderSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
