import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateMemberResponse = {
  /** The Amazon Web Services account ID of the successfully disassociated member. */
  accountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateMemberResponseSchema: Schema<DisassociateMemberResponse> =
  s.object<DisassociateMemberResponse>(
    {
      accountId: s.string(),
    },
    { additionalProperties: s.json() },
  );
