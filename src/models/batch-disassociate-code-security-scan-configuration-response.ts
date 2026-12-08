import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failedAssociationResultSchema, type FailedAssociationResult } from "./failed-association-result.js";
import {
  successfulAssociationResultSchema,
  type SuccessfulAssociationResult,
} from "./successful-association-result.js";

export type BatchDisassociateCodeSecurityScanConfigurationResponse = {
  /**
   * Details of any code repositories that failed to be disassociated from the scan configuration.
   */
  failedAssociations?: FailedAssociationResult[];
  /**
   * Details of code repositories that were successfully disassociated from the scan configuration.
   */
  successfulAssociations?: SuccessfulAssociationResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDisassociateCodeSecurityScanConfigurationResponseSchema: Schema<BatchDisassociateCodeSecurityScanConfigurationResponse> =
  s.object<BatchDisassociateCodeSecurityScanConfigurationResponse>(
    {
      failedAssociations: s.optional(s.array(s.lazy(() => failedAssociationResultSchema))),
      successfulAssociations: s.optional(s.array(s.lazy(() => successfulAssociationResultSchema))),
    },
    { additionalProperties: s.json() },
  );
