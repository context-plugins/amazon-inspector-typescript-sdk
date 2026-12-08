import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";

export type AssessmentTemplate = {
  /** The ARN of the assessment template. */
  arn: string;
  /** The name of the assessment template. */
  name: string;
  /** The ARN of the assessment target that corresponds to this assessment template. */
  assessmentTargetArn: string;
  /**
   * The duration in seconds specified for this assessment template. The default value is 3600
   * seconds (one hour). The maximum value is 86400 seconds (one day).
   */
  durationInSeconds: number;
  /** The rules packages that are specified for this assessment template. */
  rulesPackageArns: string[];
  /**
   * The user-defined attributes that are assigned to every generated finding from the assessment
   * run that uses this assessment template.
   */
  userAttributesForFindings: Attribute[];
  /**
   * The Amazon Resource Name (ARN) of the most recent assessment run associated with this
   * assessment template. This value exists only when the value of assessmentRunCount is greaterpa
   * than zero.
   */
  lastAssessmentRunArn?: string;
  /**
   * The number of existing assessment runs associated with this assessment template. This value can
   * be zero or a positive integer.
   */
  assessmentRunCount: number;
  /** The time at which the assessment template is created. */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentTemplateSchema: Schema<AssessmentTemplate> = s.object<AssessmentTemplate>(
  {
    arn: s.string(),
    name: s.string(),
    assessmentTargetArn: s.string(),
    durationInSeconds: s.int(),
    rulesPackageArns: s.array(s.string()),
    userAttributesForFindings: s.array(s.lazy(() => attributeSchema)),
    lastAssessmentRunArn: s.optional(s.string()),
    assessmentRunCount: s.int(),
    createdAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
