import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberSchema, type Member } from "./member.js";

export type GetMemberResponse = {
  member?: Member;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMemberResponseSchema: Schema<GetMemberResponse> = s.object<GetMemberResponse>(
  {
    member: s.optional(s.lazy(() => memberSchema)),
  },
  { additionalProperties: s.json() },
);
