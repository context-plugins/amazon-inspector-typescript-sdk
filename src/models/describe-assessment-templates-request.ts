import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeAssessmentTemplatesRequest = {
  assessmentTemplateArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAssessmentTemplatesRequestSchema: Schema<DescribeAssessmentTemplatesRequest> =
  s.object<DescribeAssessmentTemplatesRequest>(
    {
      assessmentTemplateArns: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
