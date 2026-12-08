import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceStatusSchema, type ResourceStatus } from "./resource-status.js";

export type Account = {
  /** The ID of the Amazon Web Services account. */
  accountId: string;
  /** The status of Amazon Inspector for the account. */
  status: string;
  resourceStatus: ResourceStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountSchema: Schema<Account> = s.object<Account>(
  {
    accountId: s.string(),
    status: s.string(),
    resourceStatus: resourceStatusSchema,
  },
  { additionalProperties: s.json() },
);
