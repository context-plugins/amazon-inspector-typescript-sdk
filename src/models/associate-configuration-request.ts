import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSecurityResourceSchema, type CodeSecurityResource } from "./code-security-resource.js";

export type AssociateConfigurationRequest = {
  /** The Amazon Resource Name (ARN) of the scan configuration. */
  scanConfigurationArn: string;
  /** Exactly one member is set. */
  resource: CodeSecurityResource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateConfigurationRequestSchema: Schema<AssociateConfigurationRequest> =
  s.object<AssociateConfigurationRequest>(
    {
      scanConfigurationArn: s.string(),
      resource: codeSecurityResourceSchema,
    },
    { additionalProperties: s.json() },
  );
