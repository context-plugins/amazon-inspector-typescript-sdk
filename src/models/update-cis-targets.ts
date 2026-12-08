import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateCisTargets = {
  /** The target account ids. */
  accountIds?: string[];
  /** The target resource tags. */
  targetResourceTags?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCisTargetsSchema: Schema<UpdateCisTargets> = s.object<UpdateCisTargets>(
  {
    accountIds: s.optional(s.array(s.string())),
    targetResourceTags: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
