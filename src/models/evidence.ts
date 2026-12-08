import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Evidence = {
  /** The evidence rule. */
  evidenceRule?: string;
  /** The evidence details. */
  evidenceDetail?: string;
  /** The evidence severity. */
  severity?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evidenceSchema: Schema<Evidence> = s.object<Evidence>(
  {
    evidenceRule: s.optional(s.string()),
    evidenceDetail: s.optional(s.string()),
    severity: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
