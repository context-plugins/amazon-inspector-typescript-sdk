import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CoverageStringFilter = {
  /** The operator to compare strings on. */
  comparison: string;
  /** The value to compare strings on. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageStringFilterSchema: Schema<CoverageStringFilter> = s.object<CoverageStringFilter>(
  {
    comparison: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
