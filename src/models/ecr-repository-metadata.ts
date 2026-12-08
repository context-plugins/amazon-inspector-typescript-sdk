import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EcrRepositoryMetadata = {
  /** The name of the Amazon ECR repository. */
  name?: string;
  /** The frequency of scans. */
  scanFrequency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecrRepositoryMetadataSchema: Schema<EcrRepositoryMetadata> = s.object<EcrRepositoryMetadata>(
  {
    name: s.optional(s.string()),
    scanFrequency: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
