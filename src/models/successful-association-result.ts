import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSecurityResourceSchema, type CodeSecurityResource } from "./code-security-resource.js";

export type SuccessfulAssociationResult = {
  /**
   * The Amazon Resource Name (ARN) of the scan configuration that was successfully associated or
   * disassociated.
   */
  scanConfigurationArn?: string;
  /** Exactly one member is set. */
  resource?: CodeSecurityResource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const successfulAssociationResultSchema: Schema<SuccessfulAssociationResult> =
  s.object<SuccessfulAssociationResult>(
    {
      scanConfigurationArn: s.optional(s.string()),
      resource: s.optional(s.lazy(() => codeSecurityResourceSchema)),
    },
    { additionalProperties: s.json() },
  );
