import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityCountsSchema, type SeverityCounts } from "./severity-counts.js";

export type LambdaLayerAggregationResponse = {
  /** The names of the Amazon Web Services Lambda functions associated with the layers. */
  functionName: string;
  /** The Resource ID of the Amazon Web Services Lambda function layer. */
  resourceId: string;
  /** The Amazon Resource Name (ARN) of the Amazon Web Services Lambda function layer. */
  layerArn: string;
  /** The account ID of the Amazon Web Services Lambda function layer. */
  accountId: string;
  severityCounts?: SeverityCounts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaLayerAggregationResponseSchema: Schema<LambdaLayerAggregationResponse> =
  s.object<LambdaLayerAggregationResponse>(
    {
      functionName: s.string(),
      resourceId: s.string(),
      layerArn: s.string(),
      accountId: s.string(),
      severityCounts: s.optional(s.lazy(() => severityCountsSchema)),
    },
    { additionalProperties: s.json() },
  );
