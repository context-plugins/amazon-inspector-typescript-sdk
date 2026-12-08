import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Counts = {
  /** The number of resources. */
  count?: number;
  /** The key associated with this group */
  groupKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const countsSchema: Schema<Counts> = s.object<Counts>(
  {
    count: s.optional(s.int()),
    groupKey: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
