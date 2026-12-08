import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateAssessmentTarget = {
  InspectorServiceUpdateAssessmentTarget: "InspectorService.UpdateAssessmentTarget",
} as const;
export type XAmzTargetUpdateAssessmentTarget =
  | (typeof XAmzTargetUpdateAssessmentTarget)[keyof typeof XAmzTargetUpdateAssessmentTarget]
  | (string & {});

export const xAmzTargetUpdateAssessmentTargetSchema: EnumSchema<XAmzTargetUpdateAssessmentTarget> =
  s.enumOf<XAmzTargetUpdateAssessmentTarget>(XAmzTargetUpdateAssessmentTarget);
