import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityCountsSchema, type SeverityCounts } from "./severity-counts.js";

export type ImageLayerAggregationResponse = {
  /** The repository the layer resides in. */
  repository: string;
  /** The resource ID of the container image layer. */
  resourceId: string;
  /** The layer hash. */
  layerHash: string;
  /**
   * The ID of the Amazon Web Services account that owns the container image hosting the layer
   * image.
   */
  accountId: string;
  /**
   * The cloud service provider associated with this image layer aggregation. Valid values: AWS –
   * Findings from Amazon Web Services resources. AZURE – Findings from Microsoft Azure resources.
   */
  cloudProvider?: string;
  /** The cloud account ID for the image layer aggregation. */
  cloudAccountId?: string;
  /** The cloud organization ID for the image layer aggregation. */
  cloudOrgId?: string;
  /**
   * The cloud Region associated with this image layer aggregation. The value format depends on the
   * cloud provider: An Amazon Web Services Region, such as us-east-1. An Azure region, such as
   * eastus.
   */
  cloudRegion?: string;
  /**
   * The cloud infrastructure partition associated with this image layer aggregation. Valid values:
   * aws – Amazon Web Services commercial Regions. aws-cn – Amazon Web Services China Regions.
   * aws-us-gov – Amazon Web Services GovCloud (US) Regions. AzureCloud – Azure commercial Regions.
   */
  cloudPartition?: string;
  severityCounts?: SeverityCounts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageLayerAggregationResponseSchema: Schema<ImageLayerAggregationResponse> =
  s.object<ImageLayerAggregationResponse>(
    {
      repository: s.string(),
      resourceId: s.string(),
      layerHash: s.string(),
      accountId: s.string(),
      cloudProvider: s.optional(s.string()),
      cloudAccountId: s.optional(s.string()),
      cloudOrgId: s.optional(s.string()),
      cloudRegion: s.optional(s.string()),
      cloudPartition: s.optional(s.string()),
      severityCounts: s.optional(s.lazy(() => severityCountsSchema)),
    },
    { additionalProperties: s.json() },
  );
