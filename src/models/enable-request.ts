import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableRequest = {
  /** A list of account IDs you want to enable Amazon Inspector scans for. */
  accountIds?: string[];
  /** The resource scan types you want to enable. */
  resourceTypes: string[];
  /** The idempotency token for the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableRequestSchema: Schema<EnableRequest> = s.object<EnableRequest>(
  {
    accountIds: s.optional(s.array(s.string())),
    resourceTypes: s.array(s.string()),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
