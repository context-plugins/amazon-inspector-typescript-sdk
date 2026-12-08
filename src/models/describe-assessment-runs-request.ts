import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeAssessmentRunsRequest = {
  /** The ARN that specifies the assessment run that you want to describe. */
  assessmentRunArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAssessmentRunsRequestSchema: Schema<DescribeAssessmentRunsRequest> =
  s.object<DescribeAssessmentRunsRequest>(
    {
      assessmentRunArns: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
