import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  searchVulnerabilitiesFilterCriteriaSchema,
  type SearchVulnerabilitiesFilterCriteria,
} from "./search-vulnerabilities-filter-criteria.js";

export type VulnerabilitiesSearchRequest = {
  filterCriteria: SearchVulnerabilitiesFilterCriteria;
  /**
   * A token to use for paginating results that are returned in the response. Set the value of this
   * parameter to null for the first request to a list action. For subsequent calls, use the
   * NextToken value returned from the previous request to continue listing results after the first
   * page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vulnerabilitiesSearchRequestSchema: Schema<VulnerabilitiesSearchRequest> =
  s.object<VulnerabilitiesSearchRequest>(
    {
      filterCriteria: searchVulnerabilitiesFilterCriteriaSchema,
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
