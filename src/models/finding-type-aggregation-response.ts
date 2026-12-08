import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityCountsSchema, type SeverityCounts } from "./severity-counts.js";

export type FindingTypeAggregationResponse = {
  /** The ID of the Amazon Web Services account associated with the findings. */
  accountId?: string;
  severityCounts?: SeverityCounts;
  /** The number of findings that have an exploit available. */
  exploitAvailableCount?: number;
  /** Details about the number of fixes. */
  fixAvailableCount?: number;
  /**
   * The cloud service provider associated with this finding type aggregation. Valid values: AWS –
   * Findings from Amazon Web Services resources. AZURE – Findings from Microsoft Azure resources.
   */
  cloudProvider?: string;
  /** The cloud account ID for the finding type aggregation. */
  cloudAccountId?: string;
  /** The cloud organization ID for the finding type aggregation. */
  cloudOrgId?: string;
  /**
   * The cloud Region associated with this finding type aggregation. The value format depends on the
   * cloud provider: An Amazon Web Services Region, such as us-east-1. An Azure region, such as
   * eastus.
   */
  cloudRegion?: string;
  /**
   * The cloud infrastructure partition associated with this finding type aggregation. Valid values:
   * aws – Amazon Web Services commercial Regions. aws-cn – Amazon Web Services China Regions.
   * aws-us-gov – Amazon Web Services GovCloud (US) Regions. AzureCloud – Azure commercial Regions.
   */
  cloudPartition?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingTypeAggregationResponseSchema: Schema<FindingTypeAggregationResponse> =
  s.object<FindingTypeAggregationResponse>(
    {
      accountId: s.optional(s.string()),
      severityCounts: s.optional(s.lazy(() => severityCountsSchema)),
      exploitAvailableCount: s.optional(s.int()),
      fixAvailableCount: s.optional(s.int()),
      cloudProvider: s.optional(s.string()),
      cloudAccountId: s.optional(s.string()),
      cloudOrgId: s.optional(s.string()),
      cloudRegion: s.optional(s.string()),
      cloudPartition: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
