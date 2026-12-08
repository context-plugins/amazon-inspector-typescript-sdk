import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DelegatedadminaccountsDisableRequest = {
  /** The Amazon Web Services account ID of the current Amazon Inspector delegated administrator. */
  delegatedAdminAccountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const delegatedadminaccountsDisableRequestSchema: Schema<DelegatedadminaccountsDisableRequest> =
  s.object<DelegatedadminaccountsDisableRequest>(
    {
      delegatedAdminAccountId: s.string(),
    },
    { additionalProperties: s.json() },
  );
