import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ListFiltersResponse = {
  /** Contains details on the filters associated with your account. */
  filters: Filter[];
  /**
   * A token to use for paginating results that are returned in the response. Set the value of this
   * parameter to null for the first request to a list action. For subsequent calls, use the
   * NextToken value returned from the previous request to continue listing results after the first
   * page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFiltersResponseSchema: Schema<ListFiltersResponse> = s.object<ListFiltersResponse>(
  {
    filters: s.array(s.lazy(() => filterSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
