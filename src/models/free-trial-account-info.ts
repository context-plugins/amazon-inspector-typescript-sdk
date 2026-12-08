import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { freeTrialInfoSchema, type FreeTrialInfo } from "./free-trial-info.js";

export type FreeTrialAccountInfo = {
  /** The account associated with the Amazon Inspector free trial information. */
  accountId: string;
  /** Contains information about the Amazon Inspector free trial for an account. */
  freeTrialInfo: FreeTrialInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const freeTrialAccountInfoSchema: Schema<FreeTrialAccountInfo> = s.object<FreeTrialAccountInfo>(
  {
    accountId: s.string(),
    freeTrialInfo: s.array(s.lazy(() => freeTrialInfoSchema)),
  },
  { additionalProperties: s.json() },
);
