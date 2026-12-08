import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssessmentTarget = {
  /** The ARN that specifies the Amazon Inspector assessment target. */
  arn: string;
  /** The name of the Amazon Inspector assessment target. */
  name: string;
  /** The ARN that specifies the resource group that is associated with the assessment target. */
  resourceGroupArn?: string;
  /** The time at which the assessment target is created. */
  createdAt: Date;
  /** The time at which UpdateAssessmentTarget is called. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentTargetSchema: Schema<AssessmentTarget> = s.object<AssessmentTarget>(
  {
    arn: s.string(),
    name: s.string(),
    resourceGroupArn: s.optional(s.string()),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
