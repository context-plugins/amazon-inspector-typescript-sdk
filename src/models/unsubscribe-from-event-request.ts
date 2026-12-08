import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventUnsubscribeFromEventRequestSchema,
  type EventUnsubscribeFromEventRequest,
} from "./event-unsubscribe-from-event-request.js";

export type UnsubscribeFromEventRequest = {
  /**
   * The ARN of the assessment template that is used during the event for which you want to stop
   * receiving SNS notifications.
   */
  resourceArn: string;
  /** The event for which you want to stop receiving SNS notifications. */
  event: EventUnsubscribeFromEventRequest;
  /** The ARN of the SNS topic to which SNS notifications are sent. */
  topicArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unsubscribeFromEventRequestSchema: Schema<UnsubscribeFromEventRequest> =
  s.object<UnsubscribeFromEventRequest>(
    {
      resourceArn: s.string(),
      event: eventUnsubscribeFromEventRequestSchema,
      topicArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
