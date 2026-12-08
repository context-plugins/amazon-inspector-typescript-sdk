import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  listCisScanConfigurationsFilterCriteriaSchema,
  type ListCisScanConfigurationsFilterCriteria,
} from "./list-cis-scan-configurations-filter-criteria.js";
import {
  sortByCisScanConfigurationListRequestSchema,
  type SortByCisScanConfigurationListRequest,
} from "./sort-by-cis-scan-configuration-list-request.js";
import {
  sortOrderCisScanConfigurationListRequestSchema,
  type SortOrderCisScanConfigurationListRequest,
} from "./sort-order-cis-scan-configuration-list-request.js";

export type CisScanConfigurationListRequest = {
  filterCriteria?: ListCisScanConfigurationsFilterCriteria;
  /** The CIS scan configuration sort by order. */
  sortBy?: SortByCisScanConfigurationListRequest;
  /** The CIS scan configuration sort order order. */
  sortOrder?: SortOrderCisScanConfigurationListRequest;
  /**
   * The pagination token from a previous request that's used to retrieve the next page of results.
   */
  nextToken?: string;
  /** The maximum number of CIS scan configurations to be returned in a single page of results. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisScanConfigurationListRequestSchema: Schema<CisScanConfigurationListRequest> =
  s.object<CisScanConfigurationListRequest>(
    {
      filterCriteria: s.optional(s.lazy(() => listCisScanConfigurationsFilterCriteriaSchema)),
      sortBy: s.optional(s.lazy(() => sortByCisScanConfigurationListRequestSchema)),
      sortOrder: s.optional(s.lazy(() => sortOrderCisScanConfigurationListRequestSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
