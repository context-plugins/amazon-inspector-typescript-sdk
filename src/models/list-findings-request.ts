import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingFilterSchema, type FindingFilter } from "./finding-filter.js";

export type ListFindingsRequest = {
  /** The ARNs of the assessment runs that generate the findings that you want to list. */
  assessmentRunArns?: string[];
  filter?: FindingFilter;
  /**
   * You can use this parameter when paginating results. Set the value of this parameter to null on
   * your first call to the ListFindings action. Subsequent calls to the action fill nextToken in
   * the request with the value of NextToken from the previous response to continue listing data.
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

export const listFindingsRequestSchema: Schema<ListFindingsRequest> = s.object<ListFindingsRequest>(
  {
    assessmentRunArns: s.optional(s.array(s.string())),
    filter: s.optional(s.lazy(() => findingFilterSchema)),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
