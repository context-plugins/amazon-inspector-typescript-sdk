import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopCisMessageProgress = {
  /** The progress' total checks. */
  totalChecks?: number;
  /** The progress' successful checks. */
  successfulChecks?: number;
  /** The progress' failed checks. */
  failedChecks?: number;
  /** The progress' not evaluated checks. */
  notEvaluatedChecks?: number;
  /** The progress' unknown checks. */
  unknownChecks?: number;
  /** The progress' not applicable checks. */
  notApplicableChecks?: number;
  /** The progress' informational checks. */
  informationalChecks?: number;
  /** The progress' error checks. */
  errorChecks?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopCisMessageProgressSchema: Schema<StopCisMessageProgress> = s.object<StopCisMessageProgress>(
  {
    totalChecks: s.optional(s.int()),
    successfulChecks: s.optional(s.int()),
    failedChecks: s.optional(s.int()),
    notEvaluatedChecks: s.optional(s.int()),
    unknownChecks: s.optional(s.int()),
    notApplicableChecks: s.optional(s.int()),
    informationalChecks: s.optional(s.int()),
    errorChecks: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
