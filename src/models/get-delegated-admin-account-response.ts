import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { delegatedAdminSchema, type DelegatedAdmin } from "./delegated-admin.js";

export type GetDelegatedAdminAccountResponse = {
  delegatedAdmin?: DelegatedAdmin;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDelegatedAdminAccountResponseSchema: Schema<GetDelegatedAdminAccountResponse> =
  s.object<GetDelegatedAdminAccountResponse>(
    {
      delegatedAdmin: s.optional(s.lazy(() => delegatedAdminSchema)),
    },
    { additionalProperties: s.json() },
  );
