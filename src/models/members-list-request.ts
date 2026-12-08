import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MembersListRequest = {
  /**
   * Specifies whether to list only currently associated members if True or to list all members
   * within the organization if False.
   */
  onlyAssociated?: boolean;
  /**
   * The maximum number of results the response can return. If your request would return more than
   * the maximum the response will return a nextToken value, use this value when you call the action
   * again to get the remaining results.
   */
  maxResults?: number;
  /**
   * A token to use for paginating results that are returned in the response. Set the value of this
   * parameter to null for the first request to a list action. If your response returns more than
   * the maxResults maximum value it will also return a nextToken value. For subsequent calls, use
   * the nextToken value returned from the previous request to continue listing results after the
   * first page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membersListRequestSchema: Schema<MembersListRequest> = s.object<MembersListRequest>(
  {
    onlyAssociated: s.optional(s.boolean()),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
