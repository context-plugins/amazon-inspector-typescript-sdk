import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringFilterSchema, type StringFilter } from "./string-filter.js";

export type LambdaLayerAggregation = {
  /** The names of the Amazon Web Services Lambda functions associated with the layers. */
  functionNames?: StringFilter[];
  /** The resource IDs for the Amazon Web Services Lambda function layers. */
  resourceIds?: StringFilter[];
  /** The Amazon Resource Name (ARN) of the Amazon Web Services Lambda function layer. */
  layerArns?: StringFilter[];
  /** The order to use for sorting the results. */
  sortOrder?: string;
  /** The finding severity to use for sorting the results. */
  sortBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaLayerAggregationSchema: Schema<LambdaLayerAggregation> = s.object<LambdaLayerAggregation>(
  {
    functionNames: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    resourceIds: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    layerArns: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    sortOrder: s.optional(s.string()),
    sortBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
