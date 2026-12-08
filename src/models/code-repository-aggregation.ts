import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringFilterSchema, type StringFilter } from "./string-filter.js";

export type CodeRepositoryAggregation = {
  /** The project names to include in the aggregation results. */
  projectNames?: StringFilter[];
  /** The repository provider types to include in the aggregation results. */
  providerTypes?: StringFilter[];
  /** The order to sort results by (ascending or descending) in the code repository aggregation. */
  sortOrder?: string;
  /** The value to sort results by in the code repository aggregation. */
  sortBy?: string;
  /** The resource IDs to include in the aggregation results. */
  resourceIds?: StringFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeRepositoryAggregationSchema: Schema<CodeRepositoryAggregation> =
  s.object<CodeRepositoryAggregation>(
    {
      projectNames: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      providerTypes: s.optional(s.array(s.lazy(() => stringFilterSchema))),
      sortOrder: s.optional(s.string()),
      sortBy: s.optional(s.string()),
      resourceIds: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
