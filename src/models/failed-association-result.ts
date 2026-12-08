import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSecurityResourceSchema, type CodeSecurityResource } from "./code-security-resource.js";
import { statusCodeSchema, type StatusCode } from "./status-code.js";

export type FailedAssociationResult = {
  /**
   * The Amazon Resource Name (ARN) of the scan configuration that failed to be associated or
   * disassociated.
   */
  scanConfigurationArn?: string;
  /** Exactly one member is set. */
  resource?: CodeSecurityResource;
  /** The status code indicating why the association or disassociation failed. */
  statusCode?: StatusCode;
  /** A message explaining why the association or disassociation failed. */
  statusMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedAssociationResultSchema: Schema<FailedAssociationResult> =
  s.object<FailedAssociationResult>(
    {
      scanConfigurationArn: s.optional(s.string()),
      resource: s.optional(s.lazy(() => codeSecurityResourceSchema)),
      statusCode: s.optional(s.lazy(() => statusCodeSchema)),
      statusMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
