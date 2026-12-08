import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityCountsSchema, type SeverityCounts } from "./severity-counts.js";

export type LambdaFunctionAggregationResponse = {
  /** The resource IDs included in the aggregation results. */
  resourceId: string;
  /** The Amazon Web Services Lambda function names included in the aggregation results. */
  functionName?: string;
  /** The runtimes included in the aggregation results. */
  runtime?: string;
  /** The tags included in the aggregation results. */
  lambdaTags?: Record<string, string>;
  /**
   * The ID of the Amazon Web Services account that owns the Amazon Web Services Lambda function.
   */
  accountId?: string;
  severityCounts?: SeverityCounts;
  /**
   * The date that the Amazon Web Services Lambda function included in the aggregation results was
   * last changed.
   */
  lastModifiedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaFunctionAggregationResponseSchema: Schema<LambdaFunctionAggregationResponse> =
  s.object<LambdaFunctionAggregationResponse>(
    {
      resourceId: s.string(),
      functionName: s.optional(s.string()),
      runtime: s.optional(s.string()),
      lambdaTags: s.optional(s.record(s.string(), s.string())),
      accountId: s.optional(s.string()),
      severityCounts: s.optional(s.lazy(() => severityCountsSchema)),
      lastModifiedAt: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
