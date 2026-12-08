import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coveredResourceSchema, type CoveredResource } from "./covered-resource.js";

export type ListCoverageResponse = {
  /**
   * A token to use for paginating results that are returned in the response. Set the value of this
   * parameter to null for the first request to a list action. For subsequent calls, use the
   * NextToken value returned from the previous request to continue listing results after the first
   * page.
   */
  nextToken?: string;
  /** An object that contains details on the covered resources in your environment. */
  coveredResources?: CoveredResource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCoverageResponseSchema: Schema<ListCoverageResponse> = s.object<ListCoverageResponse>(
  {
    nextToken: s.optional(s.string()),
    coveredResources: s.optional(s.array(s.lazy(() => coveredResourceSchema))),
  },
  { additionalProperties: s.json() },
);
