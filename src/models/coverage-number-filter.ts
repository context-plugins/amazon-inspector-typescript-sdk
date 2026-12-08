import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoverageNumberFilter = {
  /** The upper inclusive for the coverage number.&gt; */
  upperInclusive?: number;
  /** The lower inclusive for the coverage number. */
  lowerInclusive?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageNumberFilterSchema: Schema<CoverageNumberFilter> = s.object<CoverageNumberFilter>(
  {
    upperInclusive: s.optional(s.int()),
    lowerInclusive: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
