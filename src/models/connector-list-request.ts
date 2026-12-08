import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectorFilterCriteriaSchema, type ConnectorFilterCriteria } from "./connector-filter-criteria.js";

export type ConnectorListRequest = {
  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results,
   * make another request with the nextToken value returned from this request.
   */
  maxResults?: number;
  /**
   * A token to use for paginating results. Set this value to null for the first request. For
   * subsequent calls, use the nextToken value returned from the previous request.
   */
  nextToken?: string;
  filterCriteria?: ConnectorFilterCriteria;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorListRequestSchema: Schema<ConnectorListRequest> = s.object<ConnectorListRequest>(
  {
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    filterCriteria: s.optional(s.lazy(() => connectorFilterCriteriaSchema)),
  },
  { additionalProperties: s.json() },
);
