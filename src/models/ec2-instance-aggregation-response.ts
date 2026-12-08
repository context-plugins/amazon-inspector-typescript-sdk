import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityCountsSchema, type SeverityCounts } from "./severity-counts.js";

export type Ec2InstanceAggregationResponse = {
  /** The Amazon EC2 instance ID. */
  instanceId: string;
  /** The Amazon Machine Image (AMI) of the Amazon EC2 instance. */
  ami?: string;
  /** The operating system of the Amazon EC2 instance. */
  operatingSystem?: string;
  /** The tags attached to the instance. */
  instanceTags?: Record<string, string>;
  /** The Amazon Web Services account for the Amazon EC2 instance. */
  accountId?: string;
  severityCounts?: SeverityCounts;
  /** The number of network findings for the Amazon EC2 instance. */
  networkFindings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2InstanceAggregationResponseSchema: Schema<Ec2InstanceAggregationResponse> =
  s.object<Ec2InstanceAggregationResponse>(
    {
      instanceId: s.string(),
      ami: s.optional(s.string()),
      operatingSystem: s.optional(s.string()),
      instanceTags: s.optional(s.record(s.string(), s.string())),
      accountId: s.optional(s.string()),
      severityCounts: s.optional(s.lazy(() => severityCountsSchema)),
      networkFindings: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
