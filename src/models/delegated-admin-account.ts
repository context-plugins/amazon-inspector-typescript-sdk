import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DelegatedAdminAccount = {
  /**
   * The Amazon Web Services account ID of the Amazon Inspector delegated administrator for your
   * organization.
   */
  accountId?: string;
  /** The status of the Amazon Inspector delegated administrator. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const delegatedAdminAccountSchema: Schema<DelegatedAdminAccount> = s.object<DelegatedAdminAccount>(
  {
    accountId: s.optional(s.string()),
    status: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
