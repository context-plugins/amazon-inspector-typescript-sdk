import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  valueCisSecurityLevelFilterSchema,
  type ValueCisSecurityLevelFilter,
} from "./value-cis-security-level-filter.js";

export type CisSecurityLevelFilter = {
  /** The CIS security filter comparison value. @default "EQUALS" */
  comparison?: "EQUALS";
  /** The CIS security filter value. */
  value: ValueCisSecurityLevelFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisSecurityLevelFilterSchema: Schema<CisSecurityLevelFilter> = s.object<CisSecurityLevelFilter>(
  {
    comparison: s.defaulted(s.literal("EQUALS"), "EQUALS"),
    value: valueCisSecurityLevelFilterSchema,
  },
  { additionalProperties: s.json() },
);
