import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringFilterSchema, type StringFilter } from "./string-filter.js";

export type TitleAggregation = {
  /** The finding titles to aggregate on. */
  titles?: StringFilter[];
  /** The vulnerability IDs of the findings. */
  vulnerabilityIds?: StringFilter[];
  /** The resource type to aggregate on. */
  resourceType?: string;
  /** The type of finding to aggregate on. */
  findingType?: string;
  /** The order to sort results by. */
  sortOrder?: string;
  /** The value to sort results by. */
  sortBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const titleAggregationSchema: Schema<TitleAggregation> = s.object<TitleAggregation>(
  {
    titles: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    vulnerabilityIds: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    resourceType: s.optional(s.string()),
    findingType: s.optional(s.string()),
    sortOrder: s.optional(s.string()),
    sortBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
