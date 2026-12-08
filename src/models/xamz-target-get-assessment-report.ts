import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAssessmentReport = {
  InspectorServiceGetAssessmentReport: "InspectorService.GetAssessmentReport",
} as const;
export type XAmzTargetGetAssessmentReport =
  | (typeof XAmzTargetGetAssessmentReport)[keyof typeof XAmzTargetGetAssessmentReport]
  | (string & {});

export const xAmzTargetGetAssessmentReportSchema: EnumSchema<XAmzTargetGetAssessmentReport> =
  s.enumOf<XAmzTargetGetAssessmentReport>(XAmzTargetGetAssessmentReport);
