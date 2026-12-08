import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteAssessmentTarget = {
  InspectorServiceDeleteAssessmentTarget: "InspectorService.DeleteAssessmentTarget",
} as const;
export type XAmzTargetDeleteAssessmentTarget =
  | (typeof XAmzTargetDeleteAssessmentTarget)[keyof typeof XAmzTargetDeleteAssessmentTarget]
  | (string & {});

export const xAmzTargetDeleteAssessmentTargetSchema: EnumSchema<XAmzTargetDeleteAssessmentTarget> =
  s.enumOf<XAmzTargetDeleteAssessmentTarget>(XAmzTargetDeleteAssessmentTarget);
