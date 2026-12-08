import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopAssessmentRun = {
  InspectorServiceStopAssessmentRun: "InspectorService.StopAssessmentRun",
} as const;
export type XAmzTargetStopAssessmentRun =
  | (typeof XAmzTargetStopAssessmentRun)[keyof typeof XAmzTargetStopAssessmentRun]
  | (string & {});

export const xAmzTargetStopAssessmentRunSchema: EnumSchema<XAmzTargetStopAssessmentRun> =
  s.enumOf<XAmzTargetStopAssessmentRun>(XAmzTargetStopAssessmentRun);
