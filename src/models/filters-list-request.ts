import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FiltersListRequest = {
  /** The Amazon resource number (ARN) of the filter. */
  arns?: string[];
  /** The action the filter applies to matched findings. */
  action?: string;
  /**
   * A token to use for paginating results that are returned in the response. Set the value of this
   * parameter to null for the first request to a list action. If your response returns more than
   * the maxResults maximum value it will also return a nextToken value. For subsequent calls, use
   * the nextToken value returned from the previous request to continue listing results after the
   * first page.
   */
  nextToken?: string;
  /**
   * The maximum number of results the response can return. If your request would return more than
   * the maximum the response will return a nextToken value, use this value when you call the action
   * again to get the remaining results.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filtersListRequestSchema: Schema<FiltersListRequest> = s.object<FiltersListRequest>(
  {
    arns: s.optional(s.array(s.string())),
    action: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
