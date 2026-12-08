import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListExclusionsResponse = {
  /** A list of exclusions' ARNs returned by the action. */
  exclusionArns: string[];
  /**
   * When a response is generated, if there is more data to be listed, this parameters is present in
   * the response and contains the value to use for the nextToken parameter in a subsequent
   * pagination request. If there is no more data to be listed, this parameter is set to null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExclusionsResponseSchema: Schema<ListExclusionsResponse> = s.object<ListExclusionsResponse>(
  {
    exclusionArns: s.array(s.string()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
