import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterCriteriaSchema, type FilterCriteria } from "./filter-criteria.js";
import { sortCriteriaSchema, type SortCriteria } from "./sort-criteria.js";

export type FindingsListRequest = {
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
  filterCriteria?: FilterCriteria;
  sortCriteria?: SortCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingsListRequestSchema: Schema<FindingsListRequest> = s.object<FindingsListRequest>(
  {
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    filterCriteria: s.optional(s.lazy(() => filterCriteriaSchema)),
    sortCriteria: s.optional(s.lazy(() => sortCriteriaSchema)),
  },
  { additionalProperties: s.json() },
);
