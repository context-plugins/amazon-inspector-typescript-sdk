import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListExclusionsRequest = {
  /** The ARN of the assessment run that generated the exclusions that you want to list. */
  assessmentRunArn: string;
  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on
   * your first call to the ListExclusionsRequest action. Subsequent calls to the action fill
   * nextToken in the request with the value of nextToken from the previous response to continue
   * listing data.
   */
  nextToken?: string;
  /**
   * You can use this parameter to indicate the maximum number of items you want in the response.
   * The default value is 100. The maximum value is 500.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExclusionsRequestSchema: Schema<ListExclusionsRequest> = s.object<ListExclusionsRequest>(
  {
    assessmentRunArn: s.string(),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
