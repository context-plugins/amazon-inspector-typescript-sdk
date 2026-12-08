import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityCountsSchema, type SeverityCounts } from "./severity-counts.js";

export type AccountAggregationResponse = {
  /** The Amazon Web Services account ID. */
  accountId?: string;
  severityCounts?: SeverityCounts;
  /** The number of findings that have an exploit available. */
  exploitAvailableCount?: number;
  /** Details about the number of fixes. */
  fixAvailableCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountAggregationResponseSchema: Schema<AccountAggregationResponse> =
  s.object<AccountAggregationResponse>(
    {
      accountId: s.optional(s.string()),
      severityCounts: s.optional(s.lazy(() => severityCountsSchema)),
      exploitAvailableCount: s.optional(s.int()),
      fixAvailableCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
