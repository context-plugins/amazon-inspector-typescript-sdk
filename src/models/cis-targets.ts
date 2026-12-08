import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CisTargets = {
  /** The CIS target account ids. */
  accountIds?: string[];
  /** The CIS target resource tags. */
  targetResourceTags?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisTargetsSchema: Schema<CisTargets> = s.object<CisTargets>(
  {
    accountIds: s.optional(s.array(s.string())),
    targetResourceTags: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
