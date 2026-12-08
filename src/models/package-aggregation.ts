import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stringFilterSchema, type StringFilter } from "./string-filter.js";

export type PackageAggregation = {
  /** The names of packages to aggregate findings on. */
  packageNames?: StringFilter[];
  /** The order to sort results by. */
  sortOrder?: string;
  /** The value to sort results by. */
  sortBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packageAggregationSchema: Schema<PackageAggregation> = s.object<PackageAggregation>(
  {
    packageNames: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    sortOrder: s.optional(s.string()),
    sortBy: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
