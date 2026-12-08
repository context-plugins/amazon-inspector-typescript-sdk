import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityCountsSchema, type SeverityCounts } from "./severity-counts.js";

export type ServerlessFunctionAggregationResponse = {
  /** The resource ID for the serverless function. */
  resourceId: string;
  /**
   * The cloud service provider associated with this serverless function aggregation. Valid values:
   * AWS – Findings from Amazon Web Services resources. AZURE – Findings from Microsoft Azure
   * resources.
   */
  cloudProvider?: string;
  /** The cloud account ID for the serverless function aggregation. */
  cloudAccountId?: string;
  /**
   * The cloud infrastructure partition associated with this serverless function aggregation. Valid
   * values: aws – Amazon Web Services commercial Regions. aws-cn – Amazon Web Services China
   * Regions. aws-us-gov – Amazon Web Services GovCloud (US) Regions. AzureCloud – Azure commercial
   * Regions.
   */
  cloudPartition?: string;
  /**
   * The cloud Region associated with this serverless function aggregation. The value format depends
   * on the cloud provider: An Amazon Web Services Region, such as us-east-1. An Azure region, such
   * as eastus.
   */
  cloudRegion?: string;
  /** The cloud organization ID for the serverless function aggregation. */
  cloudOrgId?: string;
  /** The name of the serverless function. */
  functionName?: string;
  /** The runtime of the serverless function. */
  runtime?: string;
  /** The tags attached to the serverless function. */
  tags?: Record<string, string>;
  /** The account ID associated with the serverless function. */
  accountId?: string;
  severityCounts?: SeverityCounts;
  /** The date and time the serverless function was last modified. */
  lastModifiedAt?: Date;
  /** The number of active findings with an exploit available for the serverless function. */
  exploitAvailableActiveFindingsCount?: number;
  /** The number of active findings with a fix available for the serverless function. */
  fixAvailableActiveFindingsCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverlessFunctionAggregationResponseSchema: Schema<ServerlessFunctionAggregationResponse> =
  s.object<ServerlessFunctionAggregationResponse>(
    {
      resourceId: s.string(),
      cloudProvider: s.optional(s.string()),
      cloudAccountId: s.optional(s.string()),
      cloudPartition: s.optional(s.string()),
      cloudRegion: s.optional(s.string()),
      cloudOrgId: s.optional(s.string()),
      functionName: s.optional(s.string()),
      runtime: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      accountId: s.optional(s.string()),
      severityCounts: s.optional(s.lazy(() => severityCountsSchema)),
      lastModifiedAt: s.optional(s.dateTime()),
      exploitAvailableActiveFindingsCount: s.optional(s.int()),
      fixAvailableActiveFindingsCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
