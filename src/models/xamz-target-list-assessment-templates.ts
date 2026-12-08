import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAssessmentTemplates = {
  InspectorServiceListAssessmentTemplates: "InspectorService.ListAssessmentTemplates",
} as const;
export type XAmzTargetListAssessmentTemplates =
  | (typeof XAmzTargetListAssessmentTemplates)[keyof typeof XAmzTargetListAssessmentTemplates]
  | (string & {});

export const xAmzTargetListAssessmentTemplatesSchema: EnumSchema<XAmzTargetListAssessmentTemplates> =
  s.enumOf<XAmzTargetListAssessmentTemplates>(XAmzTargetListAssessmentTemplates);
