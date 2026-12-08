import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DurationRange = {
  /** The minimum value of the duration range. Must be greater than zero. */
  minSeconds?: number;
  /**
   * The maximum value of the duration range. Must be less than or equal to 604800 seconds (1 week).
   */
  maxSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const durationRangeSchema: Schema<DurationRange> = s.object<DurationRange>(
  {
    minSeconds: s.optional(s.int()),
    maxSeconds: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
