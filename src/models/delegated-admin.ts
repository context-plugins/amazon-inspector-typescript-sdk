import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DelegatedAdmin = {
  /**
   * The Amazon Web Services account ID of the Amazon Inspector delegated administrator for your
   * organization.
   */
  accountId?: string;
  /** The status of the Amazon Inspector delegated administrator. */
  relationshipStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const delegatedAdminSchema: Schema<DelegatedAdmin> = s.object<DelegatedAdmin>(
  {
    accountId: s.optional(s.string()),
    relationshipStatus: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
