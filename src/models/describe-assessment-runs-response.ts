import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentRunSchema, type AssessmentRun } from "./assessment-run.js";
import { failedItemDetailsSchema, type FailedItemDetails } from "./failed-item-details.js";

export type DescribeAssessmentRunsResponse = {
  /** Information about the assessment run. */
  assessmentRuns: AssessmentRun[];
  /**
   * Assessment run details that cannot be described. An error code is provided for each failed
   * item.
   */
  failedItems: Record<string, FailedItemDetails>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAssessmentRunsResponseSchema: Schema<DescribeAssessmentRunsResponse> =
  s.object<DescribeAssessmentRunsResponse>(
    {
      assessmentRuns: s.array(s.lazy(() => assessmentRunSchema)),
      failedItems: s.record(
        s.string(),
        s.lazy(() => failedItemDetailsSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
