import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usageSchema, type Usage } from "./usage.js";

export type UsageTotal = {
  /** The account ID of the account that usage data was retrieved for. */
  accountId?: string;
  /** An object representing the total usage for an account. */
  usage?: Usage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageTotalSchema: Schema<UsageTotal> = s.object<UsageTotal>(
  {
    accountId: s.optional(s.string()),
    usage: s.optional(s.array(s.lazy(() => usageSchema))),
  },
  { additionalProperties: s.json() },
);
