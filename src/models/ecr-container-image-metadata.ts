import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EcrContainerImageMetadata = {
  /** Tags associated with the Amazon ECR image metadata. */
  tags?: string[];
  /** The date an image was last pulled at. */
  imagePulledAt?: Date;
  /** The last time an Amazon ECR image was used in an Amazon ECS task or Amazon EKS pod. */
  lastInUseAt?: Date;
  /**
   * The number of Amazon ECS tasks or Amazon EKS pods where the Amazon ECR container image is in
   * use.
   */
  inUseCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecrContainerImageMetadataSchema: Schema<EcrContainerImageMetadata> =
  s.object<EcrContainerImageMetadata>(
    {
      tags: s.optional(s.array(s.string())),
      imagePulledAt: s.optional(s.dateTime()),
      lastInUseAt: s.optional(s.dateTime()),
      inUseCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
