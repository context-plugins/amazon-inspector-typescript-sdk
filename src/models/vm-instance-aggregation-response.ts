import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityCountsSchema, type SeverityCounts } from "./severity-counts.js";

export type VmInstanceAggregationResponse = {
  /** The resource ID for the VM instance. */
  resourceId: string;
  /**
   * The cloud service provider associated with this VM instance aggregation. Valid values: AWS –
   * Findings from Amazon Web Services resources. AZURE – Findings from Microsoft Azure resources.
   */
  cloudProvider?: string;
  /** The cloud account ID for the VM instance aggregation. */
  cloudAccountId?: string;
  /**
   * The cloud infrastructure partition associated with this VM instance aggregation. Valid values:
   * aws – Amazon Web Services commercial Regions. aws-cn – Amazon Web Services China Regions.
   * aws-us-gov – Amazon Web Services GovCloud (US) Regions. AzureCloud – Azure commercial Regions.
   */
  cloudPartition?: string;
  /**
   * The cloud Region associated with this VM instance aggregation. The value format depends on the
   * cloud provider: An Amazon Web Services Region, such as us-east-1. An Azure region, such as
   * eastus.
   */
  cloudRegion?: string;
  /** The cloud organization ID for the VM instance aggregation. */
  cloudOrgId?: string;
  /** The VM image reference for the VM instance. */
  vmImageReference?: string;
  /** The operating system of the VM instance. */
  operatingSystem?: string;
  /** The tags attached to the VM instance. */
  tags?: Record<string, string>;
  /** The account ID associated with the VM instance. */
  accountId?: string;
  severityCounts?: SeverityCounts;
  /**
   * The number of network findings for the VM instance. This field applies only to Amazon Web
   * Services resources.
   */
  networkFindings?: number;
  /** The number of active findings with an exploit available for the VM instance. */
  exploitAvailableActiveFindingsCount?: number;
  /** The number of active findings with a fix available for the VM instance. */
  fixAvailableActiveFindingsCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vmInstanceAggregationResponseSchema: Schema<VmInstanceAggregationResponse> =
  s.object<VmInstanceAggregationResponse>(
    {
      resourceId: s.string(),
      cloudProvider: s.optional(s.string()),
      cloudAccountId: s.optional(s.string()),
      cloudPartition: s.optional(s.string()),
      cloudRegion: s.optional(s.string()),
      cloudOrgId: s.optional(s.string()),
      vmImageReference: s.optional(s.string()),
      operatingSystem: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      accountId: s.optional(s.string()),
      severityCounts: s.optional(s.lazy(() => severityCountsSchema)),
      networkFindings: s.optional(s.int()),
      exploitAvailableActiveFindingsCount: s.optional(s.int()),
      fixAvailableActiveFindingsCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
