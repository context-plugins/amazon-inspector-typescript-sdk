import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeCrossAccountAccessRoleResponse = {
  /** The ARN that specifies the IAM role that Amazon Inspector uses to access your AWS account. */
  roleArn: string;
  /**
   * A Boolean value that specifies whether the IAM role has the necessary policies attached to
   * enable Amazon Inspector to access your AWS account.
   */
  valid: boolean;
  /** The date when the cross-account access role was registered. */
  registeredAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCrossAccountAccessRoleResponseSchema: Schema<DescribeCrossAccountAccessRoleResponse> =
  s.object<DescribeCrossAccountAccessRoleResponse>(
    {
      roleArn: s.string(),
      valid: s.boolean(),
      registeredAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
