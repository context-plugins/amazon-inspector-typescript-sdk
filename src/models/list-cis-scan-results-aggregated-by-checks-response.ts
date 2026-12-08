import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cisCheckAggregationSchema, type CisCheckAggregation } from "./cis-check-aggregation.js";

export type ListCisScanResultsAggregatedByChecksResponse = {
  /** The check aggregations. */
  checkAggregations?: CisCheckAggregation[];
  /**
   * The pagination token from a previous request that's used to retrieve the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCisScanResultsAggregatedByChecksResponseSchema: Schema<ListCisScanResultsAggregatedByChecksResponse> =
  s.object<ListCisScanResultsAggregatedByChecksResponse>(
    {
      checkAggregations: s.optional(s.array(s.lazy(() => cisCheckAggregationSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
