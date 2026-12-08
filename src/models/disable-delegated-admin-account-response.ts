import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableDelegatedAdminAccountResponse = {
  /** The Amazon Web Services account ID of the successfully disabled delegated administrator. */
  delegatedAdminAccountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableDelegatedAdminAccountResponseSchema: Schema<DisableDelegatedAdminAccountResponse> =
  s.object<DisableDelegatedAdminAccountResponse>(
    {
      delegatedAdminAccountId: s.string(),
    },
    { additionalProperties: s.json() },
  );
