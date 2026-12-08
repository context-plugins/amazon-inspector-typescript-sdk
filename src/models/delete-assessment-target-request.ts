import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAssessmentTargetRequest = {
  /** The ARN that specifies the assessment target that you want to delete. */
  assessmentTargetArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAssessmentTargetRequestSchema: Schema<DeleteAssessmentTargetRequest> =
  s.object<DeleteAssessmentTargetRequest>(
    {
      assessmentTargetArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
