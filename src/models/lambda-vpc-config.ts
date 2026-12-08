import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LambdaVpcConfig = {
  /** A list of VPC subnet IDs. */
  subnetIds?: string[];
  /**
   * The VPC security groups and subnets that are attached to an Amazon Web Services Lambda
   * function. For more information, see VPC Settings.
   */
  securityGroupIds?: string[];
  /** The ID of the VPC. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lambdaVpcConfigSchema: Schema<LambdaVpcConfig> = s.object<LambdaVpcConfig>(
  {
    subnetIds: s.optional(s.array(s.string())),
    securityGroupIds: s.optional(s.array(s.string())),
    vpcId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
