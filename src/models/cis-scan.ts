import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cisTargetsSchema, type CisTargets } from "./cis-targets.js";
import { securityLevelSchema, type SecurityLevel } from "./security-level.js";
import { statusSchema, type Status } from "./status.js";

export type CisScan = {
  /** The CIS scan's ARN. */
  scanArn: string;
  /** The CIS scan's configuration ARN. */
  scanConfigurationArn: string;
  /** The CIS scan's status. */
  status?: Status;
  /** The the name of the scan configuration that's associated with this scan. */
  scanName?: string;
  /** The CIS scan's date. */
  scanDate?: string;
  /** The CIS scan's failed checks. */
  failedChecks?: number;
  /** The CIS scan's total checks. */
  totalChecks?: number;
  targets?: CisTargets;
  /** The account or organization that schedules the CIS scan. */
  scheduledBy?: string;
  /**
   * The security level for the CIS scan. Security level refers to the Benchmark levels that CIS
   * assigns to a profile.
   */
  securityLevel?: SecurityLevel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisScanSchema: Schema<CisScan> = s.object<CisScan>(
  {
    scanArn: s.string(),
    scanConfigurationArn: s.string(),
    status: s.optional(s.lazy(() => statusSchema)),
    scanName: s.optional(s.string()),
    scanDate: s.optional(s.string()),
    failedChecks: s.optional(s.int()),
    totalChecks: s.optional(s.int()),
    targets: s.optional(s.lazy(() => cisTargetsSchema)),
    scheduledBy: s.optional(s.string()),
    securityLevel: s.optional(s.lazy(() => securityLevelSchema)),
  },
  { additionalProperties: s.json() },
);
