import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringFilterSchema, type StringFilter } from "./string-filter.js";

export type AmiAggregation = {
  /** The IDs of AMIs to aggregate findings for. */
  amis?: StringFilter[];
  /** The order to sort results by. */
  sortOrder?: string;
  /** The value to sort results by. */
  sortBy?: string;
  /** The scan sources to filter the aggregation results by. */
  scanSources?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amiAggregationSchema: Schema<AmiAggregation> = s.object<AmiAggregation>(
  {
    amis: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    sortOrder: s.optional(s.string()),
    sortBy: s.optional(s.string()),
    scanSources: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
