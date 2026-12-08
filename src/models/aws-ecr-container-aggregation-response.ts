import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityCountsSchema, type SeverityCounts } from "./severity-counts.js";

export type AwsEcrContainerAggregationResponse = {
  /** The resource ID of the container. */
  resourceId: string;
  /** The SHA value of the container image. */
  imageSha?: string;
  /** The container repository. */
  repository?: string;
  /** The architecture of the container. */
  architecture?: string;
  /** The container image stags. */
  imageTags?: string[];
  /** The Amazon Web Services account ID of the account that owns the container. */
  accountId?: string;
  severityCounts?: SeverityCounts;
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

export const awsEcrContainerAggregationResponseSchema: Schema<AwsEcrContainerAggregationResponse> =
  s.object<AwsEcrContainerAggregationResponse>(
    {
      resourceId: s.string(),
      imageSha: s.optional(s.string()),
      repository: s.optional(s.string()),
      architecture: s.optional(s.string()),
      imageTags: s.optional(s.array(s.string())),
      accountId: s.optional(s.string()),
      severityCounts: s.optional(s.lazy(() => severityCountsSchema)),
      lastInUseAt: s.optional(s.dateTime()),
      inUseCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
