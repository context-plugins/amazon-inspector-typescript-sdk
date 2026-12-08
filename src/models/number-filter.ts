import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NumberFilter = {
  /** The highest number to be included in the filter. */
  upperInclusive?: number;
  /** The lowest number to be included in the filter. */
  lowerInclusive?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const numberFilterSchema: Schema<NumberFilter> = s.object<NumberFilter>(
  {
    upperInclusive: s.optional(s.float64()),
    lowerInclusive: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
