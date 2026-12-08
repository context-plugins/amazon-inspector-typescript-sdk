import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  eventInspector2OperationsApiSchema,
  type EventInspector2OperationsApi,
} from "./event-inspector2-operations-api.js";

export type EventSubscription = {
  /** The event for which Amazon Simple Notification Service (SNS) notifications are sent. */
  event: EventInspector2OperationsApi;
  /** The time at which SubscribeToEvent is called. */
  subscribedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSubscriptionSchema: Schema<EventSubscription> = s.object<EventSubscription>(
  {
    event: eventInspector2OperationsApiSchema,
    subscribedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
