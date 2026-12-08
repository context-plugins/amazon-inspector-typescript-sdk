import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2DeepinspectionconfigurationUpdateRequest = {
  /**
   * Specify TRUE to activate Amazon Inspector deep inspection in your account, or FALSE to
   * deactivate. Member accounts in an organization cannot deactivate deep inspection, instead the
   * delegated administrator for the organization can deactivate a member account using
   * BatchUpdateMemberEc2DeepInspectionStatus.
   */
  activateDeepInspection?: boolean;
  /** The Amazon Inspector deep inspection custom paths you are adding for your account. */
  packagePaths?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2DeepinspectionconfigurationUpdateRequestSchema: Schema<Ec2DeepinspectionconfigurationUpdateRequest> =
  s.object<Ec2DeepinspectionconfigurationUpdateRequest>(
    {
      activateDeepInspection: s.optional(s.boolean()),
      packagePaths: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
