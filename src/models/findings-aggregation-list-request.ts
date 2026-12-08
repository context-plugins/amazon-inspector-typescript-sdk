import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregationRequestSchema, type AggregationRequest } from "./aggregation-request.js";
import { stringFilterSchema, type StringFilter } from "./string-filter.js";

export type FindingsAggregationListRequest = {
  /** The type of the aggregation request. */
  aggregationType: string;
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
  /** The Amazon Web Services account IDs to retrieve finding aggregation data for. */
  accountIds?: StringFilter[];
  /** Exactly one member is set. */
  aggregationRequest?: AggregationRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingsAggregationListRequestSchema: Schema<FindingsAggregationListRequest> =
  s.object<FindingsAggregationListRequest>(
    {
      aggregationType: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      accountIds: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      aggregationRequest: s.optional(s.lazy(() => aggregationRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
