import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Cvss4 = {
  /**
   * The base CVSS v4 score for the vulnerability finding, which rates the severity of the
   * vulnerability on a scale from 0 to 10.
   */
  baseScore?: number;
  /**
   * The CVSS v4 scoring vector, which contains the metrics and measurements that were used to
   * calculate the base score.
   */
  scoringVector?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cvss4Schema: Schema<Cvss4> = s.object<Cvss4>(
  {
    baseScore: s.optional(s.float64()),
    scoringVector: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
