import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DateFilter = {
  /** A timestamp representing the start of the time period filtered on. */
  startInclusive?: string;
  /** A timestamp representing the end of the time period filtered on. */
  endInclusive?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dateFilterSchema: Schema<DateFilter> = s.object<DateFilter>(
  {
    startInclusive: s.optional(s.string()),
    endInclusive: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
