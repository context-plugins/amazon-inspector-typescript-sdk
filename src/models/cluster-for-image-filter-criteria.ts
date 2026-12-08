import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClusterForImageFilterCriteria = {
  /** The resource Id to be used in the filter criteria. */
  resourceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clusterForImageFilterCriteriaSchema: Schema<ClusterForImageFilterCriteria> =
  s.object<ClusterForImageFilterCriteria>(
    {
      resourceId: s.string(),
    },
    { additionalProperties: s.json() },
  );
