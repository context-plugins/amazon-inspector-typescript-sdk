import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetInspector2AssessmentTemplateApi = {
  InspectorServiceCreateAssessmentTemplate: "InspectorService.CreateAssessmentTemplate",
} as const;
export type XAmzTargetInspector2AssessmentTemplateApi =
  | (typeof XAmzTargetInspector2AssessmentTemplateApi)[keyof typeof XAmzTargetInspector2AssessmentTemplateApi]
  | (string & {});

export const xAmzTargetInspector2AssessmentTemplateApiSchema: EnumSchema<XAmzTargetInspector2AssessmentTemplateApi> =
  s.enumOf<XAmzTargetInspector2AssessmentTemplateApi>(XAmzTargetInspector2AssessmentTemplateApi);
