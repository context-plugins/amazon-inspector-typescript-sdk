import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAssessmentTargetResponse = {
  /** The ARN that specifies the assessment target that is created. */
  assessmentTargetArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAssessmentTargetResponseSchema: Schema<CreateAssessmentTargetResponse> =
  s.object<CreateAssessmentTargetResponse>(
    {
      assessmentTargetArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
