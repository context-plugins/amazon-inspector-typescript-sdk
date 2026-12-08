import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Member = {
  /** The Amazon Web Services account ID of the member account. */
  accountId?: string;
  /** The status of the member account. */
  relationshipStatus?: string;
  /**
   * The Amazon Web Services account ID of the Amazon Inspector delegated administrator for this
   * member account.
   */
  delegatedAdminAccountId?: string;
  /** A timestamp showing when the status of this member was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberSchema: Schema<Member> = s.object<Member>(
  {
    accountId: s.optional(s.string()),
    relationshipStatus: s.optional(s.string()),
    delegatedAdminAccountId: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
