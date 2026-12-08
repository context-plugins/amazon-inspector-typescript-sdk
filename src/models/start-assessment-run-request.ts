import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartAssessmentRunRequest = {
  /** The ARN of the assessment template of the assessment run that you want to start. */
  assessmentTemplateArn: string;
  /**
   * You can specify the name for the assessment run. The name must be unique for the assessment
   * template whose ARN is used to start the assessment run.
   */
  assessmentRunName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAssessmentRunRequestSchema: Schema<StartAssessmentRunRequest> =
  s.object<StartAssessmentRunRequest>(
    {
      assessmentTemplateArn: s.string(),
      assessmentRunName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
