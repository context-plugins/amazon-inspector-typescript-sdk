import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregationResponseSchema, type AggregationResponse } from "./aggregation-response.js";

export type ListFindingAggregationsResponse = {
  /** The type of aggregation to perform. */
  aggregationType: string;
  /** Objects that contain the results of an aggregation operation. */
  responses?: AggregationResponse[];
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

export const listFindingAggregationsResponseSchema: Schema<ListFindingAggregationsResponse> =
  s.object<ListFindingAggregationsResponse>(
    {
      aggregationType: s.string(),
      responses: s.optional(s.array(s.lazy(() => aggregationResponseSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
