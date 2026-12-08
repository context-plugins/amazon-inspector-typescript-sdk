import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutoEnable = {
  /**
   * Represents whether Amazon EC2 scans are automatically enabled for new members of your Amazon
   * Inspector organization.
   */
  ec2: boolean;
  /**
   * Represents whether Amazon ECR scans are automatically enabled for new members of your Amazon
   * Inspector organization.
   */
  ecr: boolean;
  /**
   * Represents whether Amazon Web Services Lambda standard scans are automatically enabled for new
   * members of your Amazon Inspector organization.
   */
  lambda?: boolean;
  /**
   * Represents whether Lambda code scans are automatically enabled for new members of your Amazon
   * Inspector organization.
   */
  lambdaCode?: boolean;
  /**
   * Represents whether code repository scans are automatically enabled for new members of your
   * Amazon Inspector organization.
   */
  codeRepository?: boolean;
  /**
   * Represents whether Amazon Machine Image (AMI) scans are automatically enabled for new members
   * of your Amazon Inspector organization.
   */
  ami?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoEnableSchema: Schema<AutoEnable> = s.object<AutoEnable>(
  {
    ec2: s.boolean(),
    ecr: s.boolean(),
    lambda: s.optional(s.boolean()),
    lambdaCode: s.optional(s.boolean()),
    codeRepository: s.optional(s.boolean()),
    ami: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
