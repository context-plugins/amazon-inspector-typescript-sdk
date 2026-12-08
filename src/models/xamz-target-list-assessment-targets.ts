import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAssessmentTargets = {
  InspectorServiceListAssessmentTargets: "InspectorService.ListAssessmentTargets",
} as const;
export type XAmzTargetListAssessmentTargets =
  | (typeof XAmzTargetListAssessmentTargets)[keyof typeof XAmzTargetListAssessmentTargets]
  | (string & {});

export const xAmzTargetListAssessmentTargetsSchema: EnumSchema<XAmzTargetListAssessmentTargets> =
  s.enumOf<XAmzTargetListAssessmentTargets>(XAmzTargetListAssessmentTargets);
