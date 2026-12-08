import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartAssessmentRun = {
  InspectorServiceStartAssessmentRun: "InspectorService.StartAssessmentRun",
} as const;
export type XAmzTargetStartAssessmentRun =
  | (typeof XAmzTargetStartAssessmentRun)[keyof typeof XAmzTargetStartAssessmentRun]
  | (string & {});

export const xAmzTargetStartAssessmentRunSchema: EnumSchema<XAmzTargetStartAssessmentRun> =
  s.enumOf<XAmzTargetStartAssessmentRun>(XAmzTargetStartAssessmentRun);
