import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterDetailsSchema, type ClusterDetails } from "./cluster-details.js";

export type ClusterInformation = {
  /** The cluster ARN. */
  clusterArn: string;
  /** Details about the cluster. */
  clusterDetails?: ClusterDetails[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterInformationSchema: Schema<ClusterInformation> = s.object<ClusterInformation>(
  {
    clusterArn: s.string(),
    clusterDetails: s.optional(s.array(s.lazy(() => clusterDetailsSchema))),
  },
  { additionalProperties: s.json() },
);
