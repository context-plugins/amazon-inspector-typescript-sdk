import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CisNumberFilter = {
  /** The CIS number filter's upper inclusive. */
  upperInclusive?: number;
  /** The CIS number filter's lower inclusive. */
  lowerInclusive?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisNumberFilterSchema: Schema<CisNumberFilter> = s.object<CisNumberFilter>(
  {
    upperInclusive: s.optional(s.int()),
    lowerInclusive: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
