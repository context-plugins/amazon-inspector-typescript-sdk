import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  valueCisTargetStatusFilterSchema,
  type ValueCisTargetStatusFilter,
} from "./value-cis-target-status-filter.js";

export type CisTargetStatusFilter = {
  /** The comparison value of the CIS target status filter. @default "EQUALS" */
  comparison?: "EQUALS";
  /** The value of the CIS target status filter. */
  value: ValueCisTargetStatusFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisTargetStatusFilterSchema: Schema<CisTargetStatusFilter> = s.object<CisTargetStatusFilter>(
  {
    comparison: s.defaulted(s.literal("EQUALS"), "EQUALS"),
    value: valueCisTargetStatusFilterSchema,
  },
  { additionalProperties: s.json() },
);
