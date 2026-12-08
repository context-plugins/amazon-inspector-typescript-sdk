import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssociateMemberResponse = {
  /** The Amazon Web Services account ID of the successfully associated member account. */
  accountId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateMemberResponseSchema: Schema<AssociateMemberResponse> =
  s.object<AssociateMemberResponse>(
    {
      accountId: s.string(),
    },
    { additionalProperties: s.json() },
  );
