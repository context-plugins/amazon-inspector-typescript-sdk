import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringFilterSchema, type StringFilter } from "./string-filter.js";

export type RepositoryAggregation = {
  /** The names of repositories to aggregate findings on. */
  repositories?: StringFilter[];
  /** The order to sort results by. */
  sortOrder?: string;
  /** The value to sort results by. */
  sortBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const repositoryAggregationSchema: Schema<RepositoryAggregation> = s.object<RepositoryAggregation>(
  {
    repositories: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    sortOrder: s.optional(s.string()),
    sortBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
