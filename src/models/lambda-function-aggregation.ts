import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mapFilterSchema, type MapFilter } from "./map-filter.js";
import { stringFilterSchema, type StringFilter } from "./string-filter.js";

export type LambdaFunctionAggregation = {
  /** The resource IDs to include in the aggregation results. */
  resourceIds?: StringFilter[];
  /** The Amazon Web Services Lambda function names to include in the aggregation results. */
  functionNames?: StringFilter[];
  /** Returns findings aggregated by Amazon Web Services Lambda function runtime environments. */
  runtimes?: StringFilter[];
  /** The tags to include in the aggregation results. */
  functionTags?: MapFilter[];
  /** The order to use for sorting the results. */
  sortOrder?: string;
  /** The finding severity to use for sorting the results. */
  sortBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaFunctionAggregationSchema: Schema<LambdaFunctionAggregation> =
  s.object<LambdaFunctionAggregation>(
    {
      resourceIds: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      functionNames: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      runtimes: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      functionTags: s.optional(s.array(s.lazy(() => mapFilterSchema))),
      sortOrder: s.optional(s.string()),
      sortBy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
