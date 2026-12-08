import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAssessmentRunStateChangeSchema,
  type StateAssessmentRunStateChange,
} from "./state-assessment-run-state-change.js";

export type AssessmentRunStateChange = {
  /** The last time the assessment run state changed. */
  stateChangedAt: Date;
  /** The assessment run state. */
  state: StateAssessmentRunStateChange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentRunStateChangeSchema: Schema<AssessmentRunStateChange> =
  s.object<AssessmentRunStateChange>(
    {
      stateChangedAt: s.dateTime(),
      state: stateAssessmentRunStateChangeSchema,
    },
    { additionalProperties: s.json() },
  );
