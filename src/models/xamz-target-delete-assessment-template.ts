import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteAssessmentTemplate = {
  InspectorServiceDeleteAssessmentTemplate: "InspectorService.DeleteAssessmentTemplate",
} as const;
export type XAmzTargetDeleteAssessmentTemplate =
  | (typeof XAmzTargetDeleteAssessmentTemplate)[keyof typeof XAmzTargetDeleteAssessmentTemplate]
  | (string & {});

export const xAmzTargetDeleteAssessmentTemplateSchema: EnumSchema<XAmzTargetDeleteAssessmentTemplate> =
  s.enumOf<XAmzTargetDeleteAssessmentTemplate>(XAmzTargetDeleteAssessmentTemplate);
