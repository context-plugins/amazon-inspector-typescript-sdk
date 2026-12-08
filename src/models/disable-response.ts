import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountSchema, type Account } from "./account.js";
import { failedAccountSchema, type FailedAccount } from "./failed-account.js";

export type DisableResponse = {
  /**
   * Information on the accounts that have had Amazon Inspector scans successfully disabled. Details
   * are provided for each account.
   */
  accounts: Account[];
  /**
   * Information on any accounts for which Amazon Inspector scans could not be disabled. Details are
   * provided for each account.
   */
  failedAccounts?: FailedAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableResponseSchema: Schema<DisableResponse> = s.object<DisableResponse>(
  {
    accounts: s.array(s.lazy(() => accountSchema)),
    failedAccounts: s.optional(s.array(s.lazy(() => failedAccountSchema))),
  },
  { additionalProperties: s.json() },
);
