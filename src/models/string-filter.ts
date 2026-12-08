import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StringFilter = {
  /** The operator to use when comparing values in the filter. */
  comparison: string;
  /** The value to filter on. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stringFilterSchema: Schema<StringFilter> = s.object<StringFilter>(
  {
    comparison: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
