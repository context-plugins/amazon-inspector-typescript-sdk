import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAssessmentTargets = {
  InspectorServiceDescribeAssessmentTargets: "InspectorService.DescribeAssessmentTargets",
} as const;
export type XAmzTargetDescribeAssessmentTargets =
  | (typeof XAmzTargetDescribeAssessmentTargets)[keyof typeof XAmzTargetDescribeAssessmentTargets]
  | (string & {});

export const xAmzTargetDescribeAssessmentTargetsSchema: EnumSchema<XAmzTargetDescribeAssessmentTargets> =
  s.enumOf<XAmzTargetDescribeAssessmentTargets>(XAmzTargetDescribeAssessmentTargets);
