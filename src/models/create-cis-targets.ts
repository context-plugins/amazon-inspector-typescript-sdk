import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCisTargets = {
  /** The CIS target account ids. */
  accountIds: string[];
  /** The CIS target resource tags. */
  targetResourceTags: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCisTargetsSchema: Schema<CreateCisTargets> = s.object<CreateCisTargets>(
  {
    accountIds: s.array(s.string()),
    targetResourceTags: s.record(s.string(), s.unknown()),
  },
  { additionalProperties: s.json() },
);
