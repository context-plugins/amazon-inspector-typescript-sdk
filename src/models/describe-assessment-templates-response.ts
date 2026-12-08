import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentTemplateSchema, type AssessmentTemplate } from "./assessment-template.js";
import { failedItemDetailsSchema, type FailedItemDetails } from "./failed-item-details.js";

export type DescribeAssessmentTemplatesResponse = {
  /** Information about the assessment templates. */
  assessmentTemplates: AssessmentTemplate[];
  /**
   * Assessment template details that cannot be described. An error code is provided for each failed
   * item.
   */
  failedItems: Record<string, FailedItemDetails>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAssessmentTemplatesResponseSchema: Schema<DescribeAssessmentTemplatesResponse> =
  s.object<DescribeAssessmentTemplatesResponse>(
    {
      assessmentTemplates: s.array(s.lazy(() => assessmentTemplateSchema)),
      failedItems: s.record(
        s.string(),
        s.lazy(() => failedItemDetailsSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
