import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingSchema, type Finding } from "./finding.js";

export type ListFindingsResponse = {
  /**
   * A token to use for paginating results that are returned in the response. Set the value of this
   * parameter to null for the first request to a list action. For subsequent calls, use the
   * NextToken value returned from the previous request to continue listing results after the first
   * page.
   */
  nextToken?: string;
  /** Contains details on the findings in your environment. */
  findings?: Finding[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFindingsResponseSchema: Schema<ListFindingsResponse> = s.object<ListFindingsResponse>(
  {
    nextToken: s.optional(s.string()),
    findings: s.optional(s.array(s.lazy(() => findingSchema))),
  },
  { additionalProperties: s.json() },
);
