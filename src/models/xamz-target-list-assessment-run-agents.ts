import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAssessmentRunAgents = {
  InspectorServiceListAssessmentRunAgents: "InspectorService.ListAssessmentRunAgents",
} as const;
export type XAmzTargetListAssessmentRunAgents =
  | (typeof XAmzTargetListAssessmentRunAgents)[keyof typeof XAmzTargetListAssessmentRunAgents]
  | (string & {});

export const xAmzTargetListAssessmentRunAgentsSchema: EnumSchema<XAmzTargetListAssessmentRunAgents> =
  s.enumOf<XAmzTargetListAssessmentRunAgents>(XAmzTargetListAssessmentRunAgents);
