import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2DeepinspectionconfigurationOrgUpdateRequest = {
  /** The Amazon Inspector deep inspection custom paths you are adding for your organization. */
  orgPackagePaths: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2DeepinspectionconfigurationOrgUpdateRequestSchema: Schema<Ec2DeepinspectionconfigurationOrgUpdateRequest> =
  s.object<Ec2DeepinspectionconfigurationOrgUpdateRequest>(
    {
      orgPackagePaths: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
