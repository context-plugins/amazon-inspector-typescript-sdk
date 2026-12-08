import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSecurityResourceSchema, type CodeSecurityResource } from "./code-security-resource.js";

export type DisassociateConfigurationRequest = {
  /**
   * The Amazon Resource Name (ARN) of the scan configuration to disassociate from a code
   * repository.
   */
  scanConfigurationArn: string;
  /** Exactly one member is set. */
  resource: CodeSecurityResource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disassociateConfigurationRequestSchema: Schema<DisassociateConfigurationRequest> =
  s.object<DisassociateConfigurationRequest>(
    {
      scanConfigurationArn: s.string(),
      resource: codeSecurityResourceSchema,
    },
    { additionalProperties: s.json() },
  );
