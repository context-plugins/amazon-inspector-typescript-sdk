import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FreetrialinfoBatchgetRequest = {
  /** The account IDs to get free trial status for. */
  accountIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const freetrialinfoBatchgetRequestSchema: Schema<FreetrialinfoBatchgetRequest> =
  s.object<FreetrialinfoBatchgetRequest>(
    {
      accountIds: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
