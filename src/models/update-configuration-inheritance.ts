import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateConfigurationInheritance = {
  /**
   * The inheritance mode for Amazon EC2 scan configuration. Set to INHERIT_FROM_ADMIN to reset the
   * member account's Amazon EC2 scan configuration to inherit from the delegated administrator. If
   * omitted, the member account's existing Amazon EC2 scan configuration is not changed.
   */
  ec2Configuration?: string;
  /**
   * The inheritance mode for Amazon ECR scan configuration. Set to INHERIT_FROM_ADMIN to reset the
   * member account's Amazon ECR scan configuration to inherit from the delegated administrator. If
   * omitted, the member account's existing Amazon ECR scan configuration is not changed.
   */
  ecrConfiguration?: string;
  amiConfiguration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConfigurationInheritanceSchema: Schema<UpdateConfigurationInheritance> =
  s.object<UpdateConfigurationInheritance>(
    {
      ec2Configuration: s.optional(s.string()),
      ecrConfiguration: s.optional(s.string()),
      amiConfiguration: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
