import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceStatus = {
  /** The status of Amazon Inspector scanning for Amazon EC2 resources. */
  ec2: string;
  /** The status of Amazon Inspector scanning for Amazon ECR resources. */
  ecr: string;
  /** The status of Amazon Inspector scanning for Amazon Web Services Lambda function. */
  lambda?: string;
  /**
   * The status of Amazon Inspector scanning for custom application code for Amazon Web Services
   * Lambda functions.
   */
  lambdaCode?: string;
  /** The status of Amazon Inspector scanning for code repositories. */
  codeRepository?: string;
  /** The status of Amazon Machine Image (AMI) scanning for the account. */
  ami?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceStatusSchema: Schema<ResourceStatus> = s.object<ResourceStatus>(
  {
    ec2: s.string(),
    ecr: s.string(),
    lambda: s.optional(s.string()),
    lambdaCode: s.optional(s.string()),
    codeRepository: s.optional(s.string()),
    ami: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
