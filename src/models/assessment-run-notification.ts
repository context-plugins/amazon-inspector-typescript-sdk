import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSchema, type Event } from "./event.js";
import { snsPublishStatusCodeSchema, type SnsPublishStatusCode } from "./sns-publish-status-code.js";

export type AssessmentRunNotification = {
  /** The date of the notification. */
  date: Date;
  /** The event for which a notification is sent. */
  event: Event;
  /** The message included in the notification. */
  message?: string;
  /** The Boolean value that specifies whether the notification represents an error. */
  error: boolean;
  /** The SNS topic to which the SNS notification is sent. */
  snsTopicArn?: string;
  /** The status code of the SNS notification. */
  snsPublishStatusCode?: SnsPublishStatusCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentRunNotificationSchema: Schema<AssessmentRunNotification> =
  s.object<AssessmentRunNotification>(
    {
      date: s.dateTime(),
      event: eventSchema,
      message: s.optional(s.string()),
      error: s.boolean(),
      snsTopicArn: s.optional(s.string()),
      snsPublishStatusCode: s.optional(s.lazy(() => snsPublishStatusCodeSchema)),
    },
    { additionalProperties: s.json() },
  );
