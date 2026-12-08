import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The event for which Amazon Simple Notification Service (SNS) notifications are sent. */
export const EventInspector2OperationsApi = {
  AssessmentRunStarted: "ASSESSMENT_RUN_STARTED",
  AssessmentRunCompleted: "ASSESSMENT_RUN_COMPLETED",
  AssessmentRunStateChanged: "ASSESSMENT_RUN_STATE_CHANGED",
  FindingReported: "FINDING_REPORTED",
  Other: "OTHER",
} as const;
export type EventInspector2OperationsApi =
  | (typeof EventInspector2OperationsApi)[keyof typeof EventInspector2OperationsApi]
  | (string & {});

export const eventInspector2OperationsApiSchema: EnumSchema<EventInspector2OperationsApi> =
  s.enumOf<EventInspector2OperationsApi>(EventInspector2OperationsApi);
