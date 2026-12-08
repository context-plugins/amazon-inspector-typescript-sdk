import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The event for which you want to receive SNS notifications. */
export const EventSubscribeToEventRequest = {
  AssessmentRunStarted: "ASSESSMENT_RUN_STARTED",
  AssessmentRunCompleted: "ASSESSMENT_RUN_COMPLETED",
  AssessmentRunStateChanged: "ASSESSMENT_RUN_STATE_CHANGED",
  FindingReported: "FINDING_REPORTED",
  Other: "OTHER",
} as const;
export type EventSubscribeToEventRequest =
  | (typeof EventSubscribeToEventRequest)[keyof typeof EventSubscribeToEventRequest]
  | (string & {});

export const eventSubscribeToEventRequestSchema: EnumSchema<EventSubscribeToEventRequest> =
  s.enumOf<EventSubscribeToEventRequest>(EventSubscribeToEventRequest);
