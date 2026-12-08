import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateAssessmentTargetRequest = {
  /** The ARN of the assessment target that you want to update. */
  assessmentTargetArn: string;
  /** The name of the assessment target that you want to update. */
  assessmentTargetName: string;
  /**
   * The ARN of the resource group that is used to specify the new resource group to associate with
   * the assessment target.
   */
  resourceGroupArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAssessmentTargetRequestSchema: Schema<UpdateAssessmentTargetRequest> =
  s.object<UpdateAssessmentTargetRequest>(
    {
      assessmentTargetArn: s.string(),
      assessmentTargetName: s.string(),
      resourceGroupArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
