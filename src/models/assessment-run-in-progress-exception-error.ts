import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssessmentRunInProgressExceptionError = {
  /** Details of the exception error. */
  message: string;
  /** The ARNs of the assessment runs that are currently in progress. */
  assessmentRunArns: string[];
  /** Boolean value that indicates whether the ARN list of the assessment runs is truncated. */
  assessmentRunArnsTruncated: boolean;
  /** You can immediately retry your request. */
  canRetry: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentRunInProgressExceptionErrorSchema: Schema<AssessmentRunInProgressExceptionError> =
  s.object<AssessmentRunInProgressExceptionError>(
    {
      message: s.string(),
      assessmentRunArns: s.array(s.string()),
      assessmentRunArnsTruncated: s.boolean(),
      canRetry: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
