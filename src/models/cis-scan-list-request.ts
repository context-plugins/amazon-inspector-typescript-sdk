import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detailLevelSchema, type DetailLevel } from "./detail-level.js";
import {
  listCisScansFilterCriteriaSchema,
  type ListCisScansFilterCriteria,
} from "./list-cis-scans-filter-criteria.js";
import {
  sortByCisScanListRequestSchema,
  type SortByCisScanListRequest,
} from "./sort-by-cis-scan-list-request.js";
import {
  sortOrderCisScanListRequestSchema,
  type SortOrderCisScanListRequest,
} from "./sort-order-cis-scan-list-request.js";

export type CisScanListRequest = {
  filterCriteria?: ListCisScansFilterCriteria;
  /** The detail applied to the CIS scan. */
  detailLevel?: DetailLevel;
  /** The CIS scans sort by order. */
  sortBy?: SortByCisScanListRequest;
  /** The CIS scans sort order. */
  sortOrder?: SortOrderCisScanListRequest;
  /**
   * The pagination token from a previous request that's used to retrieve the next page of results.
   */
  nextToken?: string;
  /** The maximum number of results to be returned. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisScanListRequestSchema: Schema<CisScanListRequest> = s.object<CisScanListRequest>(
  {
    filterCriteria: s.optional(s.lazy(() => listCisScansFilterCriteriaSchema)),
    detailLevel: s.optional(s.lazy(() => detailLevelSchema)),
    sortBy: s.optional(s.lazy(() => sortByCisScanListRequestSchema)),
    sortOrder: s.optional(s.lazy(() => sortOrderCisScanListRequestSchema)),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
