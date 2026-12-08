import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The event for which a notification is sent. */
export const Event = {
  AssessmentRunStarted: "ASSESSMENT_RUN_STARTED",
  AssessmentRunCompleted: "ASSESSMENT_RUN_COMPLETED",
  AssessmentRunStateChanged: "ASSESSMENT_RUN_STATE_CHANGED",
  FindingReported: "FINDING_REPORTED",
  Other: "OTHER",
} as const;
export type Event = (typeof Event)[keyof typeof Event] | (string & {});

export const eventSchema: EnumSchema<Event> = s.enumOf<Event>(Event);
