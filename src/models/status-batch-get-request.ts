import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StatusBatchGetRequest = {
  /**
   * The 12-digit Amazon Web Services account IDs of the accounts to retrieve Amazon Inspector
   * status for.
   */
  accountIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statusBatchGetRequestSchema: Schema<StatusBatchGetRequest> = s.object<StatusBatchGetRequest>(
  {
    accountIds: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
