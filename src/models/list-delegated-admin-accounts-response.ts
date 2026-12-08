import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { delegatedAdminAccountSchema, type DelegatedAdminAccount } from "./delegated-admin-account.js";

export type ListDelegatedAdminAccountsResponse = {
  /** Details of the Amazon Inspector delegated administrator of your organization. */
  delegatedAdminAccounts?: DelegatedAdminAccount[];
  /**
   * A token to use for paginating results that are returned in the response. Set the value of this
   * parameter to null for the first request to a list action. For subsequent calls, use the
   * NextToken value returned from the previous request to continue listing results after the first
   * page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDelegatedAdminAccountsResponseSchema: Schema<ListDelegatedAdminAccountsResponse> =
  s.object<ListDelegatedAdminAccountsResponse>(
    {
      delegatedAdminAccounts: s.optional(s.array(s.lazy(() => delegatedAdminAccountSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
