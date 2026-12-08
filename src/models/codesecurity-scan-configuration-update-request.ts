import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeSecurityScanConfigurationSchema,
  type CodeSecurityScanConfiguration,
} from "./code-security-scan-configuration.js";

export type CodesecurityScanConfigurationUpdateRequest = {
  /** The Amazon Resource Name (ARN) of the scan configuration to update. */
  scanConfigurationArn: string;
  configuration: CodeSecurityScanConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codesecurityScanConfigurationUpdateRequestSchema: Schema<CodesecurityScanConfigurationUpdateRequest> =
  s.object<CodesecurityScanConfigurationUpdateRequest>(
    {
      scanConfigurationArn: s.string(),
      configuration: codeSecurityScanConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
