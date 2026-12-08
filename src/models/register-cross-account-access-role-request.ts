import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterCrossAccountAccessRoleRequest = {
  /**
   * The ARN of the IAM role that grants Amazon Inspector access to AWS Services needed to perform
   * security assessments.
   */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerCrossAccountAccessRoleRequestSchema: Schema<RegisterCrossAccountAccessRoleRequest> =
  s.object<RegisterCrossAccountAccessRoleRequest>(
    {
      roleArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
