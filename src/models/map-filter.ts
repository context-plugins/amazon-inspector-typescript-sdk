import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MapFilter = {
  /** The operator to use when comparing values in the filter. */
  comparison: string;
  /** The tag key used in the filter. */
  key: string;
  /** The tag value used in the filter. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mapFilterSchema: Schema<MapFilter> = s.object<MapFilter>(
  {
    comparison: s.string(),
    key: s.string(),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
