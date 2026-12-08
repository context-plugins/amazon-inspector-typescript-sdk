import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  valueCisScanStatusFilterSchema,
  type ValueCisScanStatusFilter,
} from "./value-cis-scan-status-filter.js";

export type CisScanStatusFilter = {
  /** The filter comparison value. @default "EQUALS" */
  comparison?: "EQUALS";
  /** The filter value. */
  value: ValueCisScanStatusFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisScanStatusFilterSchema: Schema<CisScanStatusFilter> = s.object<CisScanStatusFilter>(
  {
    comparison: s.defaulted(s.literal("EQUALS"), "EQUALS"),
    value: valueCisScanStatusFilterSchema,
  },
  { additionalProperties: s.json() },
);
