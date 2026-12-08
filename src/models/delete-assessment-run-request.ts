import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAssessmentRunRequest = {
  /** The ARN that specifies the assessment run that you want to delete. */
  assessmentRunArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAssessmentRunRequestSchema: Schema<DeleteAssessmentRunRequest> =
  s.object<DeleteAssessmentRunRequest>(
    {
      assessmentRunArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
