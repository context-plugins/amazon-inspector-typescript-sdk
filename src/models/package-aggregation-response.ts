import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityCountsSchema, type SeverityCounts } from "./severity-counts.js";

export type PackageAggregationResponse = {
  /** The name of the operating system package. */
  packageName: string;
  /** The ID of the Amazon Web Services account associated with the findings. */
  accountId?: string;
  severityCounts?: SeverityCounts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const packageAggregationResponseSchema: Schema<PackageAggregationResponse> =
  s.object<PackageAggregationResponse>(
    {
      packageName: s.string(),
      accountId: s.optional(s.string()),
      severityCounts: s.optional(s.lazy(() => severityCountsSchema)),
    },
    { additionalProperties: s.json() },
  );
