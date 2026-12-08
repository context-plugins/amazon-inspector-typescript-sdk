import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StatusCounts = {
  /** The number of checks that failed. */
  failed?: number;
  /** The number of checks that were skipped. */
  skipped?: number;
  /** The number of checks that passed. */
  passed?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statusCountsSchema: Schema<StatusCounts> = s.object<StatusCounts>(
  {
    failed: s.optional(s.int()),
    skipped: s.optional(s.int()),
    passed: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
