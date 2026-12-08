import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterInformationSchema, type ClusterInformation } from "./cluster-information.js";

export type GetClustersForImageResponse = {
  /** A unit of work inside of a cluster, which can include metadata about the cluster. */
  cluster: ClusterInformation[];
  /** The pagination token from a previous request used to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getClustersForImageResponseSchema: Schema<GetClustersForImageResponse> =
  s.object<GetClustersForImageResponse>(
    {
      cluster: s.array(s.lazy(() => clusterInformationSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
