import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoverageDateFilter = {
  /** A timestamp representing the start of the time period to filter results by. */
  startInclusive?: Date;
  /** A timestamp representing the end of the time period to filter results by. */
  endInclusive?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageDateFilterSchema: Schema<CoverageDateFilter> = s.object<CoverageDateFilter>(
  {
    startInclusive: s.optional(s.dateTime()),
    endInclusive: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
