import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailedMemberAccountEc2DeepInspectionStatusState = {
  /**
   * The unique identifier for the Amazon Web Services account of the organization member that
   * failed to activate Amazon Inspector deep inspection.
   */
  accountId: string;
  /**
   * The status of EC2 scanning in the account that failed to activate Amazon Inspector deep
   * inspection.
   */
  ec2ScanStatus?: string;
  /**
   * The error message explaining why the account failed to activate Amazon Inspector deep
   * inspection.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedMemberAccountEc2DeepInspectionStatusStateSchema: Schema<FailedMemberAccountEc2DeepInspectionStatusState> =
  s.object<FailedMemberAccountEc2DeepInspectionStatusState>(
    {
      accountId: s.string(),
      ec2ScanStatus: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
