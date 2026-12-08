import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subscriptionSchema, type Subscription } from "./subscription.js";

export type ListEventSubscriptionsResponse = {
  /** Details of the returned event subscriptions. */
  subscriptions: Subscription[];
  /**
   * When a response is generated, if there is more data to be listed, this parameter is present in
   * the response and contains the value to use for the nextToken parameter in a subsequent
   * pagination request. If there is no more data to be listed, this parameter is set to null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEventSubscriptionsResponseSchema: Schema<ListEventSubscriptionsResponse> =
  s.object<ListEventSubscriptionsResponse>(
    {
      subscriptions: s.array(s.lazy(() => subscriptionSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
