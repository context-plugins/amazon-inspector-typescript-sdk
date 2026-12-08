import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failedAssociationResultSchema, type FailedAssociationResult } from "./failed-association-result.js";
import {
  successfulAssociationResultSchema,
  type SuccessfulAssociationResult,
} from "./successful-association-result.js";

export type BatchAssociateCodeSecurityScanConfigurationResponse = {
  /** Details of any code repositories that failed to be associated with the scan configuration. */
  failedAssociations?: FailedAssociationResult[];
  /** Details of code repositories that were successfully associated with the scan configuration. */
  successfulAssociations?: SuccessfulAssociationResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchAssociateCodeSecurityScanConfigurationResponseSchema: Schema<BatchAssociateCodeSecurityScanConfigurationResponse> =
  s.object<BatchAssociateCodeSecurityScanConfigurationResponse>(
    {
      failedAssociations: s.optional(s.array(s.lazy(() => failedAssociationResultSchema))),
      successfulAssociations: s.optional(s.array(s.lazy(() => successfulAssociationResultSchema))),
    },
    { additionalProperties: s.json() },
  );
