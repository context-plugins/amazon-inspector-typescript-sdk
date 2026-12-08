import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { comparisonSchema, type Comparison } from "./comparison.js";

export type CisStringFilter = {
  /** The comparison value of the CIS string filter. */
  comparison: Comparison;
  /** The value of the CIS string filter. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisStringFilterSchema: Schema<CisStringFilter> = s.object<CisStringFilter>(
  {
    comparison: comparisonSchema,
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
