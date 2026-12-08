import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createCisTargetsSchema, type CreateCisTargets } from "./create-cis-targets.js";
import { scheduleSchema, type Schedule } from "./schedule.js";
import {
  securityLevelVariantLenxaoSchema,
  type SecurityLevelVariantLenxao,
} from "./security-level-variant-lenxao.js";

export type CisScanConfigurationCreateRequest = {
  /** The scan name for the CIS scan configuration. */
  scanName: string;
  /**
   * The security level for the CIS scan configuration. Security level refers to the Benchmark
   * levels that CIS assigns to a profile.
   */
  securityLevel: SecurityLevelVariantLenxao;
  /** Exactly one member is set. */
  schedule: Schedule;
  targets: CreateCisTargets;
  /** The tags for the CIS scan configuration. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisScanConfigurationCreateRequestSchema: Schema<CisScanConfigurationCreateRequest> =
  s.object<CisScanConfigurationCreateRequest>(
    {
      scanName: s.string(),
      securityLevel: securityLevelVariantLenxaoSchema,
      schedule: scheduleSchema,
      targets: createCisTargetsSchema,
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
