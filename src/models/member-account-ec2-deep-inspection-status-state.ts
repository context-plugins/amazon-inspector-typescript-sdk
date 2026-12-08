import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemberAccountEc2DeepInspectionStatusState = {
  /** The unique identifier for the Amazon Web Services account of the organization member */
  accountId: string;
  /** The state of Amazon Inspector deep inspection in the member account. */
  status?: string;
  /**
   * The error message explaining why the account failed to activate Amazon Inspector deep
   * inspection.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberAccountEc2DeepInspectionStatusStateSchema: Schema<MemberAccountEc2DeepInspectionStatusState> =
  s.object<MemberAccountEc2DeepInspectionStatusState>(
    {
      accountId: s.string(),
      status: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
