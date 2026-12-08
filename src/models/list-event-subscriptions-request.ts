import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListEventSubscriptionsRequest = {
  /**
   * The ARN of the assessment template for which you want to list the existing event subscriptions.
   */
  resourceArn?: string;
  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on
   * your first call to the ListEventSubscriptions action. Subsequent calls to the action fill
   * nextToken in the request with the value of NextToken from the previous response to continue
   * listing data.
   */
  nextToken?: string;
  /**
   * You can use this parameter to indicate the maximum number of items you want in the response.
   * The default value is 10. The maximum value is 500.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEventSubscriptionsRequestSchema: Schema<ListEventSubscriptionsRequest> =
  s.object<ListEventSubscriptionsRequest>(
    {
      resourceArn: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
