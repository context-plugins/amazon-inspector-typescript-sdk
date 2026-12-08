import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cvssScoreAdjustmentSchema, type CvssScoreAdjustment } from "./cvss-score-adjustment.js";

export type CvssScoreDetails = {
  /** The source for the CVSS score. */
  scoreSource: string;
  /** The source of the CVSS data. */
  cvssSource?: string;
  /** The CVSS version used in scoring. */
  version: string;
  /** The CVSS score. */
  score: number;
  /** The vector for the CVSS score. */
  scoringVector: string;
  /** An object that contains details about adjustment Amazon Inspector made to the CVSS score. */
  adjustments?: CvssScoreAdjustment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cvssScoreDetailsSchema: Schema<CvssScoreDetails> = s.object<CvssScoreDetails>(
  {
    scoreSource: s.string(),
    cvssSource: s.optional(s.string()),
    version: s.string(),
    score: s.float64(),
    scoringVector: s.string(),
    adjustments: s.optional(s.array(s.lazy(() => cvssScoreAdjustmentSchema))),
  },
  { additionalProperties: s.json() },
);
