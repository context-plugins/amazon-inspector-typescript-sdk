import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MembersDisassociateRequest = {
  /** The Amazon Web Services account ID of the member account to disassociate. */
  accountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const membersDisassociateRequestSchema: Schema<MembersDisassociateRequest> =
  s.object<MembersDisassociateRequest>(
    {
      accountId: s.string(),
    },
    { additionalProperties: s.json() },
  );
