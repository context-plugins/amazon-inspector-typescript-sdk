import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverageFilterCriteriaSchema, type CoverageFilterCriteria } from "./coverage-filter-criteria.js";

export type CoverageListRequest = {
  /**
   * The maximum number of results the response can return. If your request would return more than
   * the maximum the response will return a nextToken value, use this value when you call the action
   * again to get the remaining results.
   */
  maxResults?: number;
  /**
   * A token to use for paginating results that are returned in the response. Set the value of this
   * parameter to null for the first request to a list action. If your response returns more than
   * the maxResults maximum value it will also return a nextToken value. For subsequent calls, use
   * the nextToken value returned from the previous request to continue listing results after the
   * first page.
   */
  nextToken?: string;
  filterCriteria?: CoverageFilterCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageListRequestSchema: Schema<CoverageListRequest> = s.object<CoverageListRequest>(
  {
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    filterCriteria: s.optional(s.lazy(() => coverageFilterCriteriaSchema)),
  },
  { additionalProperties: s.json() },
);
