import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAssessmentTemplateResponse = {
  /** The ARN that specifies the assessment template that is created. */
  assessmentTemplateArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAssessmentTemplateResponseSchema: Schema<CreateAssessmentTemplateResponse> =
  s.object<CreateAssessmentTemplateResponse>(
    {
      assessmentTemplateArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
