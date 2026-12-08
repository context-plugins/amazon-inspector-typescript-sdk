import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateFilterSchema, type DateFilter } from "./date-filter.js";
import { numberFilterSchema, type NumberFilter } from "./number-filter.js";
import { stringFilterSchema, type StringFilter } from "./string-filter.js";

export type ContainerImageAggregation = {
  /** The resource IDs to aggregate findings for. */
  resourceIds?: StringFilter[];
  /** The image digests to aggregate findings for. */
  imageDigests?: StringFilter[];
  /** The image repositories to aggregate findings for. */
  repositories?: StringFilter[];
  /** The image registries to aggregate findings for. */
  registries?: StringFilter[];
  /** The image architectures to aggregate findings for. */
  architectures?: StringFilter[];
  /** The image tags to aggregate findings for. */
  imageTags?: StringFilter[];
  /**
   * The cloud providers to aggregate findings for. Valid values: AWS – Findings from Amazon Web
   * Services resources. AZURE – Findings from Microsoft Azure resources.
   */
  cloudProviders?: StringFilter[];
  /**
   * The cloud partitions to aggregate findings for. Valid values: aws – Amazon Web Services
   * commercial Regions. aws-cn – Amazon Web Services China Regions. aws-us-gov – Amazon Web
   * Services GovCloud (US) Regions. AzureCloud – Azure commercial Regions.
   */
  cloudPartitions?: StringFilter[];
  /**
   * The cloud regions to aggregate findings for. The value format depends on the cloud provider: An
   * Amazon Web Services Region, such as us-east-1. An Azure region, such as eastus.
   */
  cloudRegions?: StringFilter[];
  /** The cloud organization IDs to aggregate findings for. */
  cloudOrgIds?: StringFilter[];
  /** The cloud account IDs to aggregate findings for. */
  cloudAccountIds?: StringFilter[];
  /** The last in-use timestamps to aggregate findings for. */
  lastInUseAt?: DateFilter[];
  /** The in-use counts to aggregate findings for. */
  inUseCount?: NumberFilter[];
  /** The order to sort results by. Valid values are ASC and DESC. */
  sortOrder?: string;
  /**
   * The value to sort results by. Specify a field name from the aggregation response, such as
   * CRITICAL, HIGH, or ALL.
   */
  sortBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerImageAggregationSchema: Schema<ContainerImageAggregation> =
  s.object<ContainerImageAggregation>(
    {
      resourceIds: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      imageDigests: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      repositories: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      registries: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      architectures: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      imageTags: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      cloudProviders: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      cloudPartitions: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      cloudRegions: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      cloudOrgIds: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      cloudAccountIds: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      lastInUseAt: s.optional(s.array(s.lazy(() => dateFilterSchema))),
      inUseCount: s.optional(s.array(s.lazy(() => numberFilterSchema))),
      sortOrder: s.optional(s.string()),
      sortBy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
