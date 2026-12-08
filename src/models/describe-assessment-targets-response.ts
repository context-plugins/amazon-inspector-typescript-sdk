import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentTargetSchema, type AssessmentTarget } from "./assessment-target.js";
import { failedItemDetailsSchema, type FailedItemDetails } from "./failed-item-details.js";

export type DescribeAssessmentTargetsResponse = {
  /** Information about the assessment targets. */
  assessmentTargets: AssessmentTarget[];
  /**
   * Assessment target details that cannot be described. An error code is provided for each failed
   * item.
   */
  failedItems: Record<string, FailedItemDetails>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAssessmentTargetsResponseSchema: Schema<DescribeAssessmentTargetsResponse> =
  s.object<DescribeAssessmentTargetsResponse>(
    {
      assessmentTargets: s.array(s.lazy(() => assessmentTargetSchema)),
      failedItems: s.record(
        s.string(),
        s.lazy(() => failedItemDetailsSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
