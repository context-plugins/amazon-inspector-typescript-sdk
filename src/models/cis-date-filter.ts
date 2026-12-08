import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CisDateFilter = {
  /** The CIS date filter's earliest scan start time. */
  earliestScanStartTime?: string;
  /** The CIS date filter's latest scan start time. */
  latestScanStartTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisDateFilterSchema: Schema<CisDateFilter> = s.object<CisDateFilter>(
  {
    earliestScanStartTime: s.optional(s.string()),
    latestScanStartTime: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
