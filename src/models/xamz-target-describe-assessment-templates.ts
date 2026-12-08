import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAssessmentTemplates = {
  InspectorServiceDescribeAssessmentTemplates: "InspectorService.DescribeAssessmentTemplates",
} as const;
export type XAmzTargetDescribeAssessmentTemplates =
  | (typeof XAmzTargetDescribeAssessmentTemplates)[keyof typeof XAmzTargetDescribeAssessmentTemplates]
  | (string & {});

export const xAmzTargetDescribeAssessmentTemplatesSchema: EnumSchema<XAmzTargetDescribeAssessmentTemplates> =
  s.enumOf<XAmzTargetDescribeAssessmentTemplates>(XAmzTargetDescribeAssessmentTemplates);
