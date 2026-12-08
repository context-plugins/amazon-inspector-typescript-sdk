import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { durationRangeSchema, type DurationRange } from "./duration-range.js";
import {
  stateAssessmentRunFilterSchema,
  type StateAssessmentRunFilter,
} from "./state-assessment-run-filter.js";
import { timestampRangeSchema, type TimestampRange } from "./timestamp-range.js";

export type AssessmentRunFilter = {
  /**
   * For a record to match a filter, an explicit value or a string containing a wildcard that is
   * specified for this data type property must match the value of the assessmentRunName property of
   * the AssessmentRun data type.
   */
  namePattern?: string;
  /**
   * For a record to match a filter, one of the values specified for this data type property must be
   * the exact match of the value of the assessmentRunState property of the AssessmentRun data type.
   */
  states?: StateAssessmentRunFilter[];
  durationRange?: DurationRange;
  /**
   * For a record to match a filter, the value that is specified for this data type property must be
   * contained in the list of values of the rulesPackages property of the AssessmentRun data type.
   */
  rulesPackageArns?: string[];
  startTimeRange?: TimestampRange;
  completionTimeRange?: TimestampRange;
  stateChangeTimeRange?: TimestampRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentRunFilterSchema: Schema<AssessmentRunFilter> = s.object<AssessmentRunFilter>(
  {
    namePattern: s.optional(s.string()),
    states: s.optional(s.array(s.lazy(() => stateAssessmentRunFilterSchema))),
    durationRange: s.optional(s.lazy(() => durationRangeSchema)),
    rulesPackageArns: s.optional(s.array(s.string())),
    startTimeRange: s.optional(s.lazy(() => timestampRangeSchema)),
    completionTimeRange: s.optional(s.lazy(() => timestampRangeSchema)),
    stateChangeTimeRange: s.optional(s.lazy(() => timestampRangeSchema)),
  },
  { additionalProperties: s.json() },
);
