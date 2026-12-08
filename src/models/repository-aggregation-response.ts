import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityCountsSchema, type SeverityCounts } from "./severity-counts.js";

export type RepositoryAggregationResponse = {
  /** The name of the repository associated with the findings. */
  repository: string;
  /** The ID of the Amazon Web Services account associated with the findings. */
  accountId?: string;
  /**
   * The cloud service provider associated with this repository aggregation. Valid values: AWS –
   * Findings from Amazon Web Services resources. AZURE – Findings from Microsoft Azure resources.
   */
  cloudProvider?: string;
  /**
   * The cloud infrastructure partition associated with this repository aggregation. Valid values:
   * aws – Amazon Web Services commercial Regions. aws-cn – Amazon Web Services China Regions.
   * aws-us-gov – Amazon Web Services GovCloud (US) Regions. AzureCloud – Azure commercial Regions.
   */
  cloudPartition?: string;
  /**
   * The cloud Region associated with this repository aggregation. The value format depends on the
   * cloud provider: An Amazon Web Services Region, such as us-east-1. An Azure region, such as
   * eastus.
   */
  cloudRegion?: string;
  /** The cloud organization ID for the repository aggregation. */
  cloudOrgId?: string;
  /** The cloud account ID for the repository aggregation. */
  cloudAccountId?: string;
  severityCounts?: SeverityCounts;
  /** The number of container images impacted by the findings. */
  affectedImages?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repositoryAggregationResponseSchema: Schema<RepositoryAggregationResponse> =
  s.object<RepositoryAggregationResponse>(
    {
      repository: s.string(),
      accountId: s.optional(s.string()),
      cloudProvider: s.optional(s.string()),
      cloudPartition: s.optional(s.string()),
      cloudRegion: s.optional(s.string()),
      cloudOrgId: s.optional(s.string()),
      cloudAccountId: s.optional(s.string()),
      severityCounts: s.optional(s.lazy(() => severityCountsSchema)),
      affectedImages: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
