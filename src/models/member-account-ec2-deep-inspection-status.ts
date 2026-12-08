import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemberAccountEc2DeepInspectionStatus = {
  /** The unique identifier for the Amazon Web Services account of the organization member. */
  accountId: string;
  /**
   * Whether Amazon Inspector deep inspection is active in the account. If TRUE Amazon Inspector
   * deep inspection is active, if FALSE it is not active.
   */
  activateDeepInspection: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberAccountEc2DeepInspectionStatusSchema: Schema<MemberAccountEc2DeepInspectionStatus> =
  s.object<MemberAccountEc2DeepInspectionStatus>(
    {
      accountId: s.string(),
      activateDeepInspection: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
