import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceGroupTag = {
  /** A tag key. */
  key: string;
  /** The value assigned to a tag key. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceGroupTagSchema: Schema<ResourceGroupTag> = s.object<ResourceGroupTag>(
  {
    key: s.string(),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
