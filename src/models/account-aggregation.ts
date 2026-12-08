import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountAggregation = {
  /** The type of finding. */
  findingType?: string;
  /** The type of resource. */
  resourceType?: string;
  /** The sort order (ascending or descending). */
  sortOrder?: string;
  /** The value to sort by. */
  sortBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountAggregationSchema: Schema<AccountAggregation> = s.object<AccountAggregation>(
  {
    findingType: s.optional(s.string()),
    resourceType: s.optional(s.string()),
    sortOrder: s.optional(s.string()),
    sortBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
