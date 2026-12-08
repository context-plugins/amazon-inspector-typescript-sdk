import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringFilterSchema, type StringFilter } from "./string-filter.js";

export type ImageLayerAggregation = {
  /** The repository associated with the container image hosting the layers. */
  repositories?: StringFilter[];
  /** The ID of the container image layer. */
  resourceIds?: StringFilter[];
  /** The hashes associated with the layers. */
  layerHashes?: StringFilter[];
  /**
   * The cloud providers to aggregate findings for. Valid values: AWS – Findings from Amazon Web
   * Services resources. AZURE – Findings from Microsoft Azure resources.
   */
  cloudProviders?: StringFilter[];
  /** The cloud account IDs to aggregate findings for. */
  cloudAccountIds?: StringFilter[];
  /** The cloud organization IDs to aggregate findings for. */
  cloudOrgIds?: StringFilter[];
  /**
   * The cloud regions to aggregate findings for. The value format depends on the cloud provider: An
   * Amazon Web Services Region, such as us-east-1. An Azure region, such as eastus.
   */
  cloudRegions?: StringFilter[];
  /**
   * The cloud partitions to aggregate findings for. Valid values: aws – Amazon Web Services
   * commercial Regions. aws-cn – Amazon Web Services China Regions. aws-us-gov – Amazon Web
   * Services GovCloud (US) Regions. AzureCloud – Azure commercial Regions.
   */
  cloudPartitions?: StringFilter[];
  /** The order to sort results by. */
  sortOrder?: string;
  /** The value to sort results by. */
  sortBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageLayerAggregationSchema: Schema<ImageLayerAggregation> = s.object<ImageLayerAggregation>(
  {
    repositories: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    resourceIds: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    layerHashes: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudProviders: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudAccountIds: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudOrgIds: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudRegions: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudPartitions: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    sortOrder: s.optional(s.string()),
    sortBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
