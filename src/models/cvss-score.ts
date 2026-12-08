import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CvssScore = {
  /** The base CVSS score used for the finding. */
  baseScore: number;
  /** The vector string of the CVSS score. */
  scoringVector: string;
  /** The version of CVSS used for the score. */
  version: string;
  /** The source of the CVSS score. */
  source: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cvssScoreSchema: Schema<CvssScore> = s.object<CvssScore>(
  {
    baseScore: s.float64(),
    scoringVector: s.string(),
    version: s.string(),
    source: s.string(),
  },
  { additionalProperties: s.json() },
);
