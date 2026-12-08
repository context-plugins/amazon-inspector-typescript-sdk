import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAssessmentTargetRequest = {
  /**
   * The user-defined name that identifies the assessment target that you want to create. The name
   * must be unique within the AWS account.
   */
  assessmentTargetName: string;
  /**
   * The ARN that specifies the resource group that is used to create the assessment target. If
   * resourceGroupArn is not specified, all EC2 instances in the current AWS account and region are
   * included in the assessment target.
   */
  resourceGroupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAssessmentTargetRequestSchema: Schema<CreateAssessmentTargetRequest> =
  s.object<CreateAssessmentTargetRequest>(
    {
      assessmentTargetName: s.string(),
      resourceGroupArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
