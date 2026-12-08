import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssessmentTargetFilter = {
  /**
   * For a record to match a filter, an explicit value or a string that contains a wildcard that is
   * specified for this data type property must match the value of the assessmentTargetName property
   * of the AssessmentTarget data type.
   */
  assessmentTargetNamePattern?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentTargetFilterSchema: Schema<AssessmentTargetFilter> = s.object<AssessmentTargetFilter>(
  {
    assessmentTargetNamePattern: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
