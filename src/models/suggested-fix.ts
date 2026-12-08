import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SuggestedFix = {
  /** The fix's description. */
  description?: string;
  /** The fix's code. */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const suggestedFixSchema: Schema<SuggestedFix> = s.object<SuggestedFix>(
  {
    description: s.optional(s.string()),
    code: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
