import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAssessmentRuns = {
  InspectorServiceDescribeAssessmentRuns: "InspectorService.DescribeAssessmentRuns",
} as const;
export type XAmzTargetDescribeAssessmentRuns =
  | (typeof XAmzTargetDescribeAssessmentRuns)[keyof typeof XAmzTargetDescribeAssessmentRuns]
  | (string & {});

export const xAmzTargetDescribeAssessmentRunsSchema: EnumSchema<XAmzTargetDescribeAssessmentRuns> =
  s.enumOf<XAmzTargetDescribeAssessmentRuns>(XAmzTargetDescribeAssessmentRuns);
