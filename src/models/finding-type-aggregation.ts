import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FindingTypeAggregation = {
  /** The finding type to aggregate. */
  findingType?: string;
  /** The resource type to aggregate. */
  resourceType?: string;
  /** The order to sort results by. */
  sortOrder?: string;
  /** The value to sort results by. */
  sortBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingTypeAggregationSchema: Schema<FindingTypeAggregation> = s.object<FindingTypeAggregation>(
  {
    findingType: s.optional(s.string()),
    resourceType: s.optional(s.string()),
    sortOrder: s.optional(s.string()),
    sortBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
