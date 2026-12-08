import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clusterMetadataSchema, type ClusterMetadata } from "./cluster-metadata.js";

export type ClusterDetails = {
  /**
   * The last timestamp when Amazon Inspector recorded the image in use in the task or pod in the
   * cluster.
   */
  lastInUse: string;
  /** The number of tasks or pods where an image was running on the cluster. */
  runningUnitCount?: number;
  /** The number of tasks or pods where an image was stopped on the cluster in the last 24 hours. */
  stoppedUnitCount?: number;
  /** Exactly one member is set. */
  clusterMetadata: ClusterMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterDetailsSchema: Schema<ClusterDetails> = s.object<ClusterDetails>(
  {
    lastInUse: s.string(),
    runningUnitCount: s.optional(s.int()),
    stoppedUnitCount: s.optional(s.int()),
    clusterMetadata: clusterMetadataSchema,
  },
  { additionalProperties: s.json() },
);
