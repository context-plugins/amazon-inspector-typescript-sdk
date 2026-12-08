import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityCountsSchema, type SeverityCounts } from "./severity-counts.js";

export type ContainerImageAggregationResponse = {
  /** The resource ID for the container image. */
  resourceId: string;
  /**
   * The cloud service provider associated with this container image aggregation. Valid values: AWS
   * – Findings from Amazon Web Services resources. AZURE – Findings from Microsoft Azure resources.
   */
  cloudProvider?: string;
  /** The cloud account ID for the container image aggregation. */
  cloudAccountId?: string;
  /**
   * The cloud infrastructure partition associated with this container image aggregation. Valid
   * values: aws – Amazon Web Services commercial Regions. aws-cn – Amazon Web Services China
   * Regions. aws-us-gov – Amazon Web Services GovCloud (US) Regions. AzureCloud – Azure commercial
   * Regions.
   */
  cloudPartition?: string;
  /**
   * The cloud Region associated with this container image aggregation. The value format depends on
   * the cloud provider: An Amazon Web Services Region, such as us-east-1. An Azure region, such as
   * eastus.
   */
  cloudRegion?: string;
  /** The cloud organization ID for the container image aggregation. */
  cloudOrgId?: string;
  /** The image digest for the container image. */
  imageDigest?: string;
  /** The repository for the container image. */
  repository?: string;
  /** The registry for the container image. */
  registry?: string;
  /** The architecture of the container image. */
  architecture?: string;
  /** The image tags attached to the container image. */
  imageTags?: string[];
  /** The account ID associated with the container image. */
  accountId?: string;
  severityCounts?: SeverityCounts;
  /** The last time the container image was in use. */
  lastInUseAt?: Date;
  /** The number of times the container image is in use. */
  inUseCount?: number;
  /** The number of active findings with an exploit available for the container image. */
  exploitAvailableActiveFindingsCount?: number;
  /** The number of active findings with a fix available for the container image. */
  fixAvailableActiveFindingsCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerImageAggregationResponseSchema: Schema<ContainerImageAggregationResponse> =
  s.object<ContainerImageAggregationResponse>(
    {
      resourceId: s.string(),
      cloudProvider: s.optional(s.string()),
      cloudAccountId: s.optional(s.string()),
      cloudPartition: s.optional(s.string()),
      cloudRegion: s.optional(s.string()),
      cloudOrgId: s.optional(s.string()),
      imageDigest: s.optional(s.string()),
      repository: s.optional(s.string()),
      registry: s.optional(s.string()),
      architecture: s.optional(s.string()),
      imageTags: s.optional(s.array(s.string())),
      accountId: s.optional(s.string()),
      severityCounts: s.optional(s.lazy(() => severityCountsSchema)),
      lastInUseAt: s.optional(s.dateTime()),
      inUseCount: s.optional(s.int()),
      exploitAvailableActiveFindingsCount: s.optional(s.int()),
      fixAvailableActiveFindingsCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
