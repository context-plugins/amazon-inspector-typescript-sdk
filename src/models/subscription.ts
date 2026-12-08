import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSubscriptionSchema, type EventSubscription } from "./event-subscription.js";

export type Subscription = {
  /**
   * The ARN of the assessment template that is used during the event for which the SNS notification
   * is sent.
   */
  resourceArn: string;
  /**
   * The ARN of the Amazon Simple Notification Service (SNS) topic to which the SNS notifications
   * are sent.
   */
  topicArn: string;
  /** The list of existing event subscriptions. */
  eventSubscriptions: EventSubscription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionSchema: Schema<Subscription> = s.object<Subscription>(
  {
    resourceArn: s.string(),
    topicArn: s.string(),
    eventSubscriptions: s.array(s.lazy(() => eventSubscriptionSchema)),
  },
  { additionalProperties: s.json() },
);
