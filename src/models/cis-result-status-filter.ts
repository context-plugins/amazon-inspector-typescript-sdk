import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  valueCisResultStatusFilterSchema,
  type ValueCisResultStatusFilter,
} from "./value-cis-result-status-filter.js";

export type CisResultStatusFilter = {
  /** The comparison value of the CIS result status filter. @default "EQUALS" */
  comparison?: "EQUALS";
  /** The value of the CIS result status filter. */
  value: ValueCisResultStatusFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisResultStatusFilterSchema: Schema<CisResultStatusFilter> = s.object<CisResultStatusFilter>(
  {
    comparison: s.defaulted(s.literal("EQUALS"), "EQUALS"),
    value: valueCisResultStatusFilterSchema,
  },
  { additionalProperties: s.json() },
);
