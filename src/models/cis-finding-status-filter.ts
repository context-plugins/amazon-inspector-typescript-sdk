import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { valueSchema, type Value } from "./value.js";

export type CisFindingStatusFilter = {
  /** The comparison value of the CIS finding status filter. @default "EQUALS" */
  comparison?: "EQUALS";
  /** The value of the CIS finding status filter. */
  value: Value;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisFindingStatusFilterSchema: Schema<CisFindingStatusFilter> = s.object<CisFindingStatusFilter>(
  {
    comparison: s.defaulted(s.literal("EQUALS"), "EQUALS"),
    value: valueSchema,
  },
  { additionalProperties: s.json() },
);
