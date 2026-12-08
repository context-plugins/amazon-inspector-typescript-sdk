import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteAssessmentTemplateRequest = {
  /** The ARN that specifies the assessment template that you want to delete. */
  assessmentTemplateArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteAssessmentTemplateRequestSchema: Schema<DeleteAssessmentTemplateRequest> =
  s.object<DeleteAssessmentTemplateRequest>(
    {
      assessmentTemplateArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
