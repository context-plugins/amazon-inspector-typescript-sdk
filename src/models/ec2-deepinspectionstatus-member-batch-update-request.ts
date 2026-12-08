import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  memberAccountEc2DeepInspectionStatusSchema,
  type MemberAccountEc2DeepInspectionStatus,
} from "./member-account-ec2-deep-inspection-status.js";

export type Ec2DeepinspectionstatusMemberBatchUpdateRequest = {
  /**
   * The unique identifiers for the Amazon Web Services accounts to change Amazon Inspector deep
   * inspection status for.
   */
  accountIds: MemberAccountEc2DeepInspectionStatus[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2DeepinspectionstatusMemberBatchUpdateRequestSchema: Schema<Ec2DeepinspectionstatusMemberBatchUpdateRequest> =
  s.object<Ec2DeepinspectionstatusMemberBatchUpdateRequest>(
    {
      accountIds: s.array(s.lazy(() => memberAccountEc2DeepInspectionStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
