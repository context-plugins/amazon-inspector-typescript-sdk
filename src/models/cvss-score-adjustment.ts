import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CvssScoreAdjustment = {
  /** The metric used to adjust the CVSS score. */
  metric: string;
  /** The reason the CVSS score has been adjustment. */
  reason: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cvssScoreAdjustmentSchema: Schema<CvssScoreAdjustment> = s.object<CvssScoreAdjustment>(
  {
    metric: s.string(),
    reason: s.string(),
  },
  { additionalProperties: s.json() },
);
