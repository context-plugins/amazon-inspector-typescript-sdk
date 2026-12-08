import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceMapFilter = {
  /** The filter's comparison. */
  comparison: string;
  /** The filter's key. */
  key: string;
  /** The filter's value. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceMapFilterSchema: Schema<ResourceMapFilter> = s.object<ResourceMapFilter>(
  {
    comparison: s.string(),
    key: s.string(),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
