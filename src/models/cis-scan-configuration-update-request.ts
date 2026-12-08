import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleSchema, type Schedule } from "./schedule.js";
import {
  securityLevelVariantLenxaoSchema,
  type SecurityLevelVariantLenxao,
} from "./security-level-variant-lenxao.js";
import { updateCisTargetsSchema, type UpdateCisTargets } from "./update-cis-targets.js";

export type CisScanConfigurationUpdateRequest = {
  /** The CIS scan configuration ARN. */
  scanConfigurationArn: string;
  /** The scan name for the CIS scan configuration. */
  scanName?: string;
  /**
   * The security level for the CIS scan configuration. Security level refers to the Benchmark
   * levels that CIS assigns to a profile.
   */
  securityLevel?: SecurityLevelVariantLenxao;
  /** Exactly one member is set. */
  schedule?: Schedule;
  targets?: UpdateCisTargets;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisScanConfigurationUpdateRequestSchema: Schema<CisScanConfigurationUpdateRequest> =
  s.object<CisScanConfigurationUpdateRequest>(
    {
      scanConfigurationArn: s.string(),
      scanName: s.optional(s.string()),
      securityLevel: s.optional(s.lazy(() => securityLevelVariantLenxaoSchema)),
      schedule: s.optional(s.lazy(() => scheduleSchema)),
      targets: s.optional(s.lazy(() => updateCisTargetsSchema)),
    },
    { additionalProperties: s.json() },
  );
