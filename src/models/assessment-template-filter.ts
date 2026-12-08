import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { durationRangeSchema, type DurationRange } from "./duration-range.js";

export type AssessmentTemplateFilter = {
  /**
   * For a record to match a filter, an explicit value or a string that contains a wildcard that is
   * specified for this data type property must match the value of the assessmentTemplateName
   * property of the AssessmentTemplate data type.
   */
  namePattern?: string;
  durationRange?: DurationRange;
  /**
   * For a record to match a filter, the values that are specified for this data type property must
   * be contained in the list of values of the rulesPackageArns property of the AssessmentTemplate
   * data type.
   */
  rulesPackageArns?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentTemplateFilterSchema: Schema<AssessmentTemplateFilter> =
  s.object<AssessmentTemplateFilter>(
    {
      namePattern: s.optional(s.string()),
      durationRange: s.optional(s.lazy(() => durationRangeSchema)),
      rulesPackageArns: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
