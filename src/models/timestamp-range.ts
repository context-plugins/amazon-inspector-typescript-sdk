import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimestampRange = {
  /** The minimum value of the timestamp range. */
  beginDate?: Date;
  /** The maximum value of the timestamp range. */
  endDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timestampRangeSchema: Schema<TimestampRange> = s.object<TimestampRange>(
  {
    beginDate: s.optional(s.dateTime()),
    endDate: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
