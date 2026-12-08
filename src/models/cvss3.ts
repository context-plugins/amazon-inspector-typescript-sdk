import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Cvss3 = {
  /** The CVSS v3 base score for the vulnerability. */
  baseScore?: number;
  /** The scoring vector associated with the CVSS v3 score. */
  scoringVector?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cvss3Schema: Schema<Cvss3> = s.object<Cvss3>(
  {
    baseScore: s.optional(s.float64()),
    scoringVector: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
