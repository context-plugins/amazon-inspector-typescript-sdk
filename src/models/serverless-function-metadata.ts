import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServerlessFunctionMetadata = {
  /** The name of the serverless function. */
  serverlessFunctionName?: string;
  /** The runtime of the serverless function. */
  runtime?: string;
  /** The tags associated with the serverless function. */
  functionTags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverlessFunctionMetadataSchema: Schema<ServerlessFunctionMetadata> =
  s.object<ServerlessFunctionMetadata>(
    {
      serverlessFunctionName: s.optional(s.string()),
      runtime: s.optional(s.string()),
      functionTags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
