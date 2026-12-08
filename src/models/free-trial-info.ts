import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FreeTrialInfo = {
  /** The type of scan covered by the Amazon Inspector free trail. */
  type: string;
  /** The date and time that the Amazon Inspector free trail started for a given account. */
  start: string;
  /** The date and time that the Amazon Inspector free trail ends for a given account. */
  end: string;
  /** The order to sort results by. */
  status: string;
  /** The cloud provider associated with the free trial information. */
  cloudProvider?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const freeTrialInfoSchema: Schema<FreeTrialInfo> = s.object<FreeTrialInfo>(
  {
    type: s.string(),
    start: s.string(),
    end: s.string(),
    status: s.string(),
    cloudProvider: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
