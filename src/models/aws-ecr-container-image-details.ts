import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsEcrContainerImageDetails = {
  /** The name of the repository the Amazon ECR container image resides in. */
  repositoryName: string;
  /** The image tags attached to the Amazon ECR container image. */
  imageTags?: string[];
  /** The date and time the Amazon ECR container image was pushed. */
  pushedAt?: Date;
  /** The image author of the Amazon ECR container image. */
  author?: string;
  /** The architecture of the Amazon ECR container image. */
  architecture?: string;
  /** The image hash of the Amazon ECR container image. */
  imageHash: string;
  /** The registry for the Amazon ECR container image. */
  registry: string;
  /** The platform of the Amazon ECR container image. */
  platform?: string;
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

export const awsEcrContainerImageDetailsSchema: Schema<AwsEcrContainerImageDetails> =
  s.object<AwsEcrContainerImageDetails>(
    {
      repositoryName: s.string(),
      imageTags: s.optional(s.array(s.string())),
      pushedAt: s.optional(s.dateTime()),
      author: s.optional(s.string()),
      architecture: s.optional(s.string()),
      imageHash: s.string(),
      registry: s.string(),
      platform: s.optional(s.string()),
      lastInUseAt: s.optional(s.dateTime()),
      inUseCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
