import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityCountsSchema, type SeverityCounts } from "./severity-counts.js";

export type AmiAggregationResponse = {
  /** The ID of the AMI that findings were aggregated for. */
  ami: string;
  /** The Amazon Web Services account ID for the AMI. */
  accountId?: string;
  /**
   * The cloud service provider associated with this Amazon Machine Image (AMI) aggregation. Valid
   * values: AWS – Findings from Amazon Web Services resources. AZURE – Findings from Microsoft
   * Azure resources.
   */
  cloudProvider?: string;
  /**
   * The cloud infrastructure partition associated with this AMI aggregation. Valid values: aws –
   * Amazon Web Services commercial Regions. aws-cn – Amazon Web Services China Regions. aws-us-gov
   * – Amazon Web Services GovCloud (US) Regions. AzureCloud – Azure commercial Regions.
   */
  cloudPartition?: string;
  /**
   * The cloud Region associated with this AMI aggregation. The value format depends on the cloud
   * provider: An Amazon Web Services Region, such as us-east-1. An Azure region, such as eastus.
   */
  cloudRegion?: string;
  /** The cloud organization ID for the AMI aggregation. */
  cloudOrgId?: string;
  /** The cloud account ID for the AMI aggregation. */
  cloudAccountId?: string;
  severityCounts?: SeverityCounts;
  /** The IDs of Amazon EC2 instances using this AMI. */
  affectedInstances?: number;
  /** The source of the scan that generated the findings for the Amazon Machine Image (AMI). */
  scanSource?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amiAggregationResponseSchema: Schema<AmiAggregationResponse> = s.object<AmiAggregationResponse>(
  {
    ami: s.string(),
    accountId: s.optional(s.string()),
    cloudProvider: s.optional(s.string()),
    cloudPartition: s.optional(s.string()),
    cloudRegion: s.optional(s.string()),
    cloudOrgId: s.optional(s.string()),
    cloudAccountId: s.optional(s.string()),
    severityCounts: s.optional(s.lazy(() => severityCountsSchema)),
    affectedInstances: s.optional(s.int()),
    scanSource: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
