import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Image = {
  /** The name of the repository the container image resides in. */
  repositoryName?: string;
  /** The registry for the container image. */
  registry?: string;
  /** The image tags attached to the container image. */
  imageTags?: string[];
  /** The image digest of the container image. */
  imageDigest?: string;
  /** The date and time the container image was pushed. */
  pushedAt?: Date;
  /** The architecture of the container image. */
  architecture?: string;
  /** The author of the container image. */
  author?: string;
  /** The number of times the container image is in use. */
  inUseCount?: number;
  /** The last time the container image was in use. */
  lastInUseAt?: Date;
  /** The platform of the container image. */
  platform?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageSchema: Schema<Image> = s.object<Image>(
  {
    repositoryName: s.optional(s.string()),
    registry: s.optional(s.string()),
    imageTags: s.optional(s.array(s.string())),
    imageDigest: s.optional(s.string()),
    pushedAt: s.optional(s.dateTime()),
    architecture: s.optional(s.string()),
    author: s.optional(s.string()),
    inUseCount: s.optional(s.int()),
    lastInUseAt: s.optional(s.dateTime()),
    platform: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
