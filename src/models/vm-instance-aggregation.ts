import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mapFilterSchema, type MapFilter } from "./map-filter.js";
import { stringFilterSchema, type StringFilter } from "./string-filter.js";

export type VmInstanceAggregation = {
  /** The resource IDs to aggregate findings for. */
  resourceIds?: StringFilter[];
  /** The operating systems to aggregate findings for. */
  operatingSystems?: StringFilter[];
  /** The instance tags to aggregate findings for. */
  instanceTags?: MapFilter[];
  /** The VM image references to aggregate findings for. */
  vmImageReferences?: StringFilter[];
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
  /** The order to sort results by. Valid values are ASC and DESC. */
  sortOrder?: string;
  /**
   * The value to sort results by. Specify a field name from the aggregation response, such as
   * CRITICAL, HIGH, ALL, or NETWORK_FINDINGS.
   */
  sortBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vmInstanceAggregationSchema: Schema<VmInstanceAggregation> = s.object<VmInstanceAggregation>(
  {
    resourceIds: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    operatingSystems: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    instanceTags: s.optional(s.array(s.lazy(() => mapFilterSchema))),
    vmImageReferences: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudProviders: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudPartitions: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudRegions: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudOrgIds: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudAccountIds: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    sortOrder: s.optional(s.string()),
    sortBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
