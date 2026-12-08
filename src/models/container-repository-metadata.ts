import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerRepositoryMetadata = {
  /** The name of the container repository. */
  name?: string;
  /** The scan frequency for the container repository. */
  scanFrequency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerRepositoryMetadataSchema: Schema<ContainerRepositoryMetadata> =
  s.object<ContainerRepositoryMetadata>(
    {
      name: s.optional(s.string()),
      scanFrequency: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
