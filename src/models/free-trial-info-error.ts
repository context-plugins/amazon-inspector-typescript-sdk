import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FreeTrialInfoError = {
  /** The account associated with the Amazon Inspector free trial information. */
  accountId: string;
  /** The error code. */
  code: string;
  /** The error message returned. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const freeTrialInfoErrorSchema: Schema<FreeTrialInfoError> = s.object<FreeTrialInfoError>(
  {
    accountId: s.string(),
    code: s.string(),
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
