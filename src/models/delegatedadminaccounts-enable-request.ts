import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DelegatedadminaccountsEnableRequest = {
  /** The Amazon Web Services account ID of the Amazon Inspector delegated administrator. */
  delegatedAdminAccountId: string;
  /** The idempotency token for the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const delegatedadminaccountsEnableRequestSchema: Schema<DelegatedadminaccountsEnableRequest> =
  s.object<DelegatedadminaccountsEnableRequest>(
    {
      delegatedAdminAccountId: s.string(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
