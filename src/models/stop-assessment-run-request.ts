import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stopActionSchema, type StopAction } from "./stop-action.js";

export type StopAssessmentRunRequest = {
  /** The ARN of the assessment run that you want to stop. */
  assessmentRunArn: string;
  /**
   * An input option that can be set to either START_EVALUATION or SKIP_EVALUATION. START_EVALUATION
   * (the default value), stops the AWS agent from collecting data and begins the results evaluation
   * and the findings generation process. SKIP_EVALUATION cancels the assessment run immediately,
   * after which no findings are generated.
   */
  stopAction?: StopAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopAssessmentRunRequestSchema: Schema<StopAssessmentRunRequest> =
  s.object<StopAssessmentRunRequest>(
    {
      assessmentRunArn: s.string(),
      stopAction: s.optional(s.lazy(() => stopActionSchema)),
    },
    { additionalProperties: s.json() },
  );
