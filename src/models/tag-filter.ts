import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagFilter = {
  /** The tag filter comparison value. @default "EQUALS" */
  comparison?: "EQUALS";
  /** The tag filter key. */
  key: string;
  /** The tag filter value. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagFilterSchema: Schema<TagFilter> = s.object<TagFilter>(
  {
    comparison: s.defaulted(s.literal("EQUALS"), "EQUALS"),
    key: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
