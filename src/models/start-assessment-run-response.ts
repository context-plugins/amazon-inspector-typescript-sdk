import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartAssessmentRunResponse = {
  /** The ARN of the assessment run that has been started. */
  assessmentRunArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAssessmentRunResponseSchema: Schema<StartAssessmentRunResponse> =
  s.object<StartAssessmentRunResponse>(
    {
      assessmentRunArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
