import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { levelSchema, type Level } from "./level.js";
import { statusCountsSchema, type StatusCounts } from "./status-counts.js";

export type CisCheckAggregation = {
  /** The scan ARN for the CIS check scan ARN. */
  scanArn: string;
  /** The check ID for the CIS check. */
  checkId?: string;
  /** The CIS check title. */
  title?: string;
  /** The description for the CIS check. */
  checkDescription?: string;
  /** The CIS check level. */
  level?: Level;
  /** The account ID for the CIS check. */
  accountId?: string;
  statusCounts?: StatusCounts;
  /** The CIS check platform. */
  platform?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisCheckAggregationSchema: Schema<CisCheckAggregation> = s.object<CisCheckAggregation>(
  {
    scanArn: s.string(),
    checkId: s.optional(s.string()),
    title: s.optional(s.string()),
    checkDescription: s.optional(s.string()),
    level: s.optional(s.lazy(() => levelSchema)),
    accountId: s.optional(s.string()),
    statusCounts: s.optional(s.lazy(() => statusCountsSchema)),
    platform: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
