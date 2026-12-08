import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceStatusSchema, type ResourceStatus } from "./resource-status.js";

export type FailedAccount = {
  /** The Amazon Web Services account ID. */
  accountId: string;
  /** The status of Amazon Inspector for the account. */
  status?: string;
  resourceStatus?: ResourceStatus;
  /** The error code explaining why the account failed to enable Amazon Inspector. */
  errorCode: string;
  /** The error message received when the account failed to enable Amazon Inspector. */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedAccountSchema: Schema<FailedAccount> = s.object<FailedAccount>(
  {
    accountId: s.string(),
    status: s.optional(s.string()),
    resourceStatus: s.optional(s.lazy(() => resourceStatusSchema)),
    errorCode: s.string(),
    errorMessage: s.string(),
  },
  { additionalProperties: s.json() },
);
