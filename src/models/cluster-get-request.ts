import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clusterForImageFilterCriteriaSchema,
  type ClusterForImageFilterCriteria,
} from "./cluster-for-image-filter-criteria.js";

export type ClusterGetRequest = {
  filter: ClusterForImageFilterCriteria;
  /** The maximum number of results to be returned in a single page of results. */
  maxResults?: number;
  /** The pagination token from a previous request used to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterGetRequestSchema: Schema<ClusterGetRequest> = s.object<ClusterGetRequest>(
  {
    filter: clusterForImageFilterCriteriaSchema,
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
