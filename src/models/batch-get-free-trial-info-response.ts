import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { freeTrialAccountInfoSchema, type FreeTrialAccountInfo } from "./free-trial-account-info.js";
import { freeTrialInfoErrorSchema, type FreeTrialInfoError } from "./free-trial-info-error.js";

export type BatchGetFreeTrialInfoResponse = {
  /**
   * An array of objects that provide Amazon Inspector free trial details for each of the requested
   * accounts.
   */
  accounts: FreeTrialAccountInfo[];
  /** An array of objects detailing any accounts that free trial data could not be returned for. */
  failedAccounts: FreeTrialInfoError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetFreeTrialInfoResponseSchema: Schema<BatchGetFreeTrialInfoResponse> =
  s.object<BatchGetFreeTrialInfoResponse>(
    {
      accounts: s.array(s.lazy(() => freeTrialAccountInfoSchema)),
      failedAccounts: s.array(s.lazy(() => freeTrialInfoErrorSchema)),
    },
    { additionalProperties: s.json() },
  );
