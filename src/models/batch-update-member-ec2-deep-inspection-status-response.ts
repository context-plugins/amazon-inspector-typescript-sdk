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

export type BatchUpdateMemberEc2DeepInspectionStatusResponse = {
  /**
   * An array of objects that provide details for each of the accounts that Amazon Inspector deep
   * inspection status was successfully changed for.
   */
  accountIds?: MemberAccountEc2DeepInspectionStatusState[];
  /**
   * An array of objects that provide details for each of the accounts that Amazon Inspector deep
   * inspection status could not be successfully changed for.
   */
  failedAccountIds?: FailedMemberAccountEc2DeepInspectionStatusState[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchUpdateMemberEc2DeepInspectionStatusResponseSchema: Schema<BatchUpdateMemberEc2DeepInspectionStatusResponse> =
  s.object<BatchUpdateMemberEc2DeepInspectionStatusResponse>(
    {
      accountIds: s.optional(s.array(s.lazy(() => memberAccountEc2DeepInspectionStatusStateSchema))),
      failedAccountIds: s.optional(
        s.array(s.lazy(() => failedMemberAccountEc2DeepInspectionStatusStateSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
