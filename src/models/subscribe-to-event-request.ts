import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventSubscribeToEventRequestSchema,
  type EventSubscribeToEventRequest,
} from "./event-subscribe-to-event-request.js";

export type SubscribeToEventRequest = {
  /**
   * The ARN of the assessment template that is used during the event for which you want to receive
   * SNS notifications.
   */
  resourceArn: string;
  /** The event for which you want to receive SNS notifications. */
  event: EventSubscribeToEventRequest;
  /** The ARN of the SNS topic to which the SNS notifications are sent. */
  topicArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscribeToEventRequestSchema: Schema<SubscribeToEventRequest> =
  s.object<SubscribeToEventRequest>(
    {
      resourceArn: s.string(),
      event: eventSubscribeToEventRequestSchema,
      topicArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
