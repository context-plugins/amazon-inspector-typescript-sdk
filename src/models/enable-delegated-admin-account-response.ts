import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableDelegatedAdminAccountResponse = {
  /**
   * The Amazon Web Services account ID of the successfully Amazon Inspector delegated
   * administrator.
   */
  delegatedAdminAccountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableDelegatedAdminAccountResponseSchema: Schema<EnableDelegatedAdminAccountResponse> =
  s.object<EnableDelegatedAdminAccountResponse>(
    {
      delegatedAdminAccountId: s.string(),
    },
    { additionalProperties: s.json() },
  );
