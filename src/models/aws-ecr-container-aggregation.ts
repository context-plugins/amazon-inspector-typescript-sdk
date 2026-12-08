import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateFilterSchema, type DateFilter } from "./date-filter.js";
import { numberFilterSchema, type NumberFilter } from "./number-filter.js";
import { stringFilterSchema, type StringFilter } from "./string-filter.js";

export type AwsEcrContainerAggregation = {
  /** The container resource IDs. */
  resourceIds?: StringFilter[];
  /** The image SHA values. */
  imageShas?: StringFilter[];
  /** The container repositories. */
  repositories?: StringFilter[];
  /** The architecture of the containers. */
  architectures?: StringFilter[];
  /** The image tags. */
  imageTags?: StringFilter[];
  /** The sort order (ascending or descending). */
  sortOrder?: string;
  /** The value to sort by. */
  sortBy?: string;
  /** The last time an Amazon ECR image was used in an Amazon ECS task or Amazon EKS pod. */
  lastInUseAt?: DateFilter[];
  /**
   * The number of Amazon ECS tasks or Amazon EKS pods where the Amazon ECR container image is in
   * use.
   */
  inUseCount?: NumberFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsEcrContainerAggregationSchema: Schema<AwsEcrContainerAggregation> =
  s.object<AwsEcrContainerAggregation>(
    {
      resourceIds: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      imageShas: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      repositories: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      architectures: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      imageTags: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      sortOrder: s.optional(s.string()),
      sortBy: s.optional(s.string()),
      lastInUseAt: s.optional(s.array(s.lazy(() => dateFilterSchema))),
      inUseCount: s.optional(s.array(s.lazy(() => numberFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
