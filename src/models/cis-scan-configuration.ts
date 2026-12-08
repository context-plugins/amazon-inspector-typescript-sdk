import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cisTargetsSchema, type CisTargets } from "./cis-targets.js";
import { scheduleSchema, type Schedule } from "./schedule.js";
import {
  securityLevelCisScanConfigurationSchema,
  type SecurityLevelCisScanConfiguration,
} from "./security-level-cis-scan-configuration.js";

export type CisScanConfiguration = {
  /** The CIS scan configuration's scan configuration ARN. */
  scanConfigurationArn: string;
  /** The CIS scan configuration's owner ID. */
  ownerId?: string;
  /** The name of the CIS scan configuration. */
  scanName?: string;
  /** The CIS scan configuration's security level. */
  securityLevel?: SecurityLevelCisScanConfiguration;
  /** Exactly one member is set. */
  schedule?: Schedule;
  targets?: CisTargets;
  /** The CIS scan configuration's tags. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisScanConfigurationSchema: Schema<CisScanConfiguration> = s.object<CisScanConfiguration>(
  {
    scanConfigurationArn: s.string(),
    ownerId: s.optional(s.string()),
    scanName: s.optional(s.string()),
    securityLevel: s.optional(s.lazy(() => securityLevelCisScanConfigurationSchema)),
    schedule: s.optional(s.lazy(() => scheduleSchema)),
    targets: s.optional(s.lazy(() => cisTargetsSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
