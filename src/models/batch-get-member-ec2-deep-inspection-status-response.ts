import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failedMemberAccountEc2DeepInspectionStatusStateSchema,
  type FailedMemberAccountEc2DeepInspectionStatusState,
} from "./failed-member-account-ec2-deep-inspection-status-state.js";
import {
  memberAccountEc2DeepInspectionStatusStateSchema,
  type MemberAccountEc2DeepInspectionStatusState,
} from "./member-account-ec2-deep-inspection-status-state.js";

export type BatchGetMemberEc2DeepInspectionStatusResponse = {
  /**
   * An array of objects that provide details on the activation status of Amazon Inspector deep
   * inspection for each of the requested accounts.
   */
  accountIds?: MemberAccountEc2DeepInspectionStatusState[];
  /**
   * An array of objects that provide details on any accounts that failed to activate Amazon
   * Inspector deep inspection and why.
   */
  failedAccountIds?: FailedMemberAccountEc2DeepInspectionStatusState[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetMemberEc2DeepInspectionStatusResponseSchema: Schema<BatchGetMemberEc2DeepInspectionStatusResponse> =
  s.object<BatchGetMemberEc2DeepInspectionStatusResponse>(
    {
      accountIds: s.optional(s.array(s.lazy(() => memberAccountEc2DeepInspectionStatusStateSchema))),
      failedAccountIds: s.optional(
        s.array(s.lazy(() => failedMemberAccountEc2DeepInspectionStatusStateSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
