import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  valueCisTargetStatusReasonFilterSchema,
  type ValueCisTargetStatusReasonFilter,
} from "./value-cis-target-status-reason-filter.js";

export type CisTargetStatusReasonFilter = {
  /** The comparison value of the CIS target status reason filter. @default "EQUALS" */
  comparison?: "EQUALS";
  /** The value of the CIS target status reason filter. */
  value: ValueCisTargetStatusReasonFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisTargetStatusReasonFilterSchema: Schema<CisTargetStatusReasonFilter> =
  s.object<CisTargetStatusReasonFilter>(
    {
      comparison: s.defaulted(s.literal("EQUALS"), "EQUALS"),
      value: valueCisTargetStatusReasonFilterSchema,
    },
    { additionalProperties: s.json() },
  );
