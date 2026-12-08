import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Cvss2 = {
  /** The CVSS v2 base score for the vulnerability. */
  baseScore?: number;
  /** The scoring vector associated with the CVSS v2 score. */
  scoringVector?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cvss2Schema: Schema<Cvss2> = s.object<Cvss2>(
  {
    baseScore: s.optional(s.float64()),
    scoringVector: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
