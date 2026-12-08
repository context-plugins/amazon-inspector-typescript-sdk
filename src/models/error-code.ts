import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Code that indicates the type of error that is generated. */
export const ErrorCode = {
  AccessDeniedToAssessmentTarget: "ACCESS_DENIED_TO_ASSESSMENT_TARGET",
  AccessDeniedToAssessmentTemplate: "ACCESS_DENIED_TO_ASSESSMENT_TEMPLATE",
  AccessDeniedToAssessmentRun: "ACCESS_DENIED_TO_ASSESSMENT_RUN",
  AccessDeniedToFinding: "ACCESS_DENIED_TO_FINDING",
  AccessDeniedToResourceGroup: "ACCESS_DENIED_TO_RESOURCE_GROUP",
  AccessDeniedToRulesPackage: "ACCESS_DENIED_TO_RULES_PACKAGE",
  AccessDeniedToSnsTopic: "ACCESS_DENIED_TO_SNS_TOPIC",
  AccessDeniedToIamRole: "ACCESS_DENIED_TO_IAM_ROLE",
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode] | (string & {});

export const errorCodeSchema: EnumSchema<ErrorCode> = s.enumOf<ErrorCode>(ErrorCode);
