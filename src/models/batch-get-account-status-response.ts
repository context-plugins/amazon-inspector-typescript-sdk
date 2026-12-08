import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountStateSchema, type AccountState } from "./account-state.js";
import { failedAccountSchema, type FailedAccount } from "./failed-account.js";

export type BatchGetAccountStatusResponse = {
  /**
   * An array of objects that provide details on the status of Amazon Inspector for each of the
   * requested accounts.
   */
  accounts: AccountState[];
  /** An array of objects detailing any accounts that failed to enable Amazon Inspector and why. */
  failedAccounts?: FailedAccount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAccountStatusResponseSchema: Schema<BatchGetAccountStatusResponse> =
  s.object<BatchGetAccountStatusResponse>(
    {
      accounts: s.array(s.lazy(() => accountStateSchema)),
      failedAccounts: s.optional(s.array(s.lazy(() => failedAccountSchema))),
    },
    { additionalProperties: s.json() },
  );
