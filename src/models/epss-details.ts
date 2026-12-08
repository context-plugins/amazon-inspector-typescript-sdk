import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EpssDetails = {
  /** The EPSS score. */
  score?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const epssDetailsSchema: Schema<EpssDetails> = s.object<EpssDetails>(
  {
    score: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
