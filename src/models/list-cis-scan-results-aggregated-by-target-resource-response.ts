import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cisTargetResourceAggregationSchema,
  type CisTargetResourceAggregation,
} from "./cis-target-resource-aggregation.js";

export type ListCisScanResultsAggregatedByTargetResourceResponse = {
  /** The resource aggregations. */
  targetResourceAggregations?: CisTargetResourceAggregation[];
  /**
   * The pagination token from a previous request that's used to retrieve the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCisScanResultsAggregatedByTargetResourceResponseSchema: Schema<ListCisScanResultsAggregatedByTargetResourceResponse> =
  s.object<ListCisScanResultsAggregatedByTargetResourceResponse>(
    {
      targetResourceAggregations: s.optional(s.array(s.lazy(() => cisTargetResourceAggregationSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
