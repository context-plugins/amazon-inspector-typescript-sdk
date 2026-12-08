import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LambdaFunctionMetadata = {
  /** The resource tags on an Amazon Web Services Lambda function. */
  functionTags?: Record<string, string>;
  /**
   * The layers for an Amazon Web Services Lambda function. A Lambda function can have up to five
   * layers.
   */
  layers?: string[];
  /** The name of a function. */
  functionName?: string;
  /** An Amazon Web Services Lambda function's runtime. */
  runtime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaFunctionMetadataSchema: Schema<LambdaFunctionMetadata> = s.object<LambdaFunctionMetadata>(
  {
    functionTags: s.optional(s.record(s.string(), s.string())),
    layers: s.optional(s.array(s.string())),
    functionName: s.optional(s.string()),
    runtime: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
