import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2DeepinspectionstatusMemberBatchGetRequest = {
  /**
   * The unique identifiers for the Amazon Web Services accounts to retrieve Amazon Inspector deep
   * inspection activation status for.
   */
  accountIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2DeepinspectionstatusMemberBatchGetRequestSchema: Schema<Ec2DeepinspectionstatusMemberBatchGetRequest> =
  s.object<Ec2DeepinspectionstatusMemberBatchGetRequest>(
    {
      accountIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
