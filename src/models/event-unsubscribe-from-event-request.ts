import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The event for which you want to stop receiving SNS notifications. */
export const EventUnsubscribeFromEventRequest = {
  AssessmentRunStarted: "ASSESSMENT_RUN_STARTED",
  AssessmentRunCompleted: "ASSESSMENT_RUN_COMPLETED",
  AssessmentRunStateChanged: "ASSESSMENT_RUN_STATE_CHANGED",
  FindingReported: "FINDING_REPORTED",
  Other: "OTHER",
} as const;
export type EventUnsubscribeFromEventRequest =
  | (typeof EventUnsubscribeFromEventRequest)[keyof typeof EventUnsubscribeFromEventRequest]
  | (string & {});

export const eventUnsubscribeFromEventRequestSchema: EnumSchema<EventUnsubscribeFromEventRequest> =
  s.enumOf<EventUnsubscribeFromEventRequest>(EventUnsubscribeFromEventRequest);
