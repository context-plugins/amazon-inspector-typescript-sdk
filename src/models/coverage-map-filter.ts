import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoverageMapFilter = {
  /** The operator to compare coverage on. */
  comparison: string;
  /** The tag key associated with the coverage map filter. */
  key: string;
  /** The tag value associated with the coverage map filter. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageMapFilterSchema: Schema<CoverageMapFilter> = s.object<CoverageMapFilter>(
  {
    comparison: s.string(),
    key: s.string(),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
