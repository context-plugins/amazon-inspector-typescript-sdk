import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ContainerImageMetadata = {
  /** The tags attached to the container image. */
  imageTags?: string[];
  /** The date and time the container image was pulled. */
  imagePulledAt?: Date;
  /** The last time the container image was in use. */
  lastInUseAt?: Date;
  /** The number of times the container image is in use. */
  inUseCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerImageMetadataSchema: Schema<ContainerImageMetadata> = s.object<ContainerImageMetadata>(
  {
    imageTags: s.optional(s.array(s.string())),
    imagePulledAt: s.optional(s.dateTime()),
    lastInUseAt: s.optional(s.dateTime()),
    inUseCount: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
