import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  amiScanModeConfigurationSchema,
  type AmiScanModeConfiguration,
} from "./ami-scan-mode-configuration.js";

export type AmiConfiguration = {
  /** Restricts scanning to AMIs that were last launched within the specified duration. */
  lastLaunchedWithin?: string;
  /** Restricts scanning to AMIs that were created within the specified duration. */
  createdWithin?: string;
  scanModeConfiguration: AmiScanModeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amiConfigurationSchema: Schema<AmiConfiguration> = s.object<AmiConfiguration>(
  {
    lastLaunchedWithin: s.optional(s.string()),
    createdWithin: s.optional(s.string()),
    scanModeConfiguration: amiScanModeConfigurationSchema,
  },
  { additionalProperties: s.json() },
);
