import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityCountsSchema, type SeverityCounts } from "./severity-counts.js";

export type CodeRepositoryAggregationResponse = {
  /** The names of the projects associated with the code repository. */
  projectNames: string;
  /** The type of repository provider for the code repository. */
  providerType?: string;
  severityCounts?: SeverityCounts;
  /** The number of active findings that have an exploit available for the code repository. */
  exploitAvailableActiveFindingsCount?: number;
  /** The number of active findings that have a fix available for the code repository. */
  fixAvailableActiveFindingsCount?: number;
  /** The Amazon Web Services account ID associated with the code repository. */
  accountId?: string;
  /** The resource ID of the code repository. */
  resourceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeRepositoryAggregationResponseSchema: Schema<CodeRepositoryAggregationResponse> =
  s.object<CodeRepositoryAggregationResponse>(
    {
      projectNames: s.string(),
      providerType: s.optional(s.string()),
      severityCounts: s.optional(s.lazy(() => severityCountsSchema)),
      exploitAvailableActiveFindingsCount: s.optional(s.int()),
      fixAvailableActiveFindingsCount: s.optional(s.int()),
      accountId: s.optional(s.string()),
      resourceId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
