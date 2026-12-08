import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countsSchema, type Counts } from "./counts.js";

export type ListCoverageStatisticsResponse = {
  /** An array with the number for each group. */
  countsByGroup?: Counts[];
  /** The total number for all groups. */
  totalCounts: number;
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

export const listCoverageStatisticsResponseSchema: Schema<ListCoverageStatisticsResponse> =
  s.object<ListCoverageStatisticsResponse>(
    {
      countsByGroup: s.optional(s.array(s.lazy(() => countsSchema))),
      totalCounts: s.int(),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
