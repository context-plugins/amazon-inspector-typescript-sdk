import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusCountsSchema, type StatusCounts } from "./status-counts.js";
import { targetStatusReasonSchema, type TargetStatusReason } from "./target-status-reason.js";
import { targetStatusSchema, type TargetStatus } from "./target-status.js";

export type CisTargetResourceAggregation = {
  /** The scan ARN for the CIS target resource. */
  scanArn: string;
  /** The ID of the target resource. */
  targetResourceId?: string;
  /** The account ID for the CIS target resource. */
  accountId?: string;
  /** The tag for the target resource. */
  targetResourceTags?: Record<string, unknown>;
  statusCounts?: StatusCounts;
  /** The platform for the CIS target resource. */
  platform?: string;
  /** The status of the target resource. */
  targetStatus?: TargetStatus;
  /** The reason for the target resource. */
  targetStatusReason?: TargetStatusReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisTargetResourceAggregationSchema: Schema<CisTargetResourceAggregation> =
  s.object<CisTargetResourceAggregation>(
    {
      scanArn: s.string(),
      targetResourceId: s.optional(s.string()),
      accountId: s.optional(s.string()),
      targetResourceTags: s.optional(s.record(s.string(), s.unknown())),
      statusCounts: s.optional(s.lazy(() => statusCountsSchema)),
      platform: s.optional(s.string()),
      targetStatus: s.optional(s.lazy(() => targetStatusSchema)),
      targetStatusReason: s.optional(s.lazy(() => targetStatusReasonSchema)),
    },
    { additionalProperties: s.json() },
  );
