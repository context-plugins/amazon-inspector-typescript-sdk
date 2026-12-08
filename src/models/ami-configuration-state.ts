import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  amiScanModeConfigurationSchema,
  type AmiScanModeConfiguration,
} from "./ami-scan-mode-configuration.js";

export type AmiConfigurationState = {
  /** Restricts scanning to AMIs that were last launched within the specified duration. */
  lastLaunchedWithin?: string;
  /** Restricts scanning to AMIs that were created within the specified duration. */
  createdWithin?: string;
  scanModeConfiguration?: AmiScanModeConfiguration;
  /** The status of the AMI scan configuration. */
  status?: string;
  /** The date and time when the AMI scan configuration was last updated. */
  updatedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amiConfigurationStateSchema: Schema<AmiConfigurationState> = s.object<AmiConfigurationState>(
  {
    lastLaunchedWithin: s.optional(s.string()),
    createdWithin: s.optional(s.string()),
    scanModeConfiguration: s.optional(s.lazy(() => amiScanModeConfigurationSchema)),
    status: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
