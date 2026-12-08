import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Epss = {
  /** The Exploit Prediction Scoring System (EPSS) score. */
  score?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const epssSchema: Schema<Epss> = s.object<Epss>(
  {
    score: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
