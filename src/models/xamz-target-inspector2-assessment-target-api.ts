import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetInspector2AssessmentTargetApi = {
  InspectorServiceCreateAssessmentTarget: "InspectorService.CreateAssessmentTarget",
} as const;
export type XAmzTargetInspector2AssessmentTargetApi =
  | (typeof XAmzTargetInspector2AssessmentTargetApi)[keyof typeof XAmzTargetInspector2AssessmentTargetApi]
  | (string & {});

export const xAmzTargetInspector2AssessmentTargetApiSchema: EnumSchema<XAmzTargetInspector2AssessmentTargetApi> =
  s.enumOf<XAmzTargetInspector2AssessmentTargetApi>(XAmzTargetInspector2AssessmentTargetApi);
