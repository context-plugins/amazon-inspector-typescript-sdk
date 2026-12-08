import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendationSchema, type Recommendation } from "./recommendation.js";

export type Remediation = {
  recommendation?: Recommendation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const remediationSchema: Schema<Remediation> = s.object<Remediation>(
  {
    recommendation: s.optional(s.lazy(() => recommendationSchema)),
  },
  { additionalProperties: s.json() },
);
