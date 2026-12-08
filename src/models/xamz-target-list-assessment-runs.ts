import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAssessmentRuns = {
  InspectorServiceListAssessmentRuns: "InspectorService.ListAssessmentRuns",
} as const;
export type XAmzTargetListAssessmentRuns =
  | (typeof XAmzTargetListAssessmentRuns)[keyof typeof XAmzTargetListAssessmentRuns]
  | (string & {});

export const xAmzTargetListAssessmentRunsSchema: EnumSchema<XAmzTargetListAssessmentRuns> =
  s.enumOf<XAmzTargetListAssessmentRuns>(XAmzTargetListAssessmentRuns);
