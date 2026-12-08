import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeAssessmentTargetsRequest = {
  /** The ARNs that specifies the assessment targets that you want to describe. */
  assessmentTargetArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAssessmentTargetsRequestSchema: Schema<DescribeAssessmentTargetsRequest> =
  s.object<DescribeAssessmentTargetsRequest>(
    {
      assessmentTargetArns: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
