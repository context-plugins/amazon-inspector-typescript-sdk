import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerRegistryMetadata = {
  /** The name of the container registry. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerRegistryMetadataSchema: Schema<ContainerRegistryMetadata> =
  s.object<ContainerRegistryMetadata>(
    {
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
