import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MembersGetRequest = {
  /** The Amazon Web Services account ID of the member account to retrieve information on. */
  accountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membersGetRequestSchema: Schema<MembersGetRequest> = s.object<MembersGetRequest>(
  {
    accountId: s.string(),
  },
  { additionalProperties: s.json() },
);
