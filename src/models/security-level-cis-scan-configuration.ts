import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The CIS scan configuration's security level. */
export const SecurityLevelCisScanConfiguration = {
  Level1: "LEVEL_1",
  Level2: "LEVEL_2",
} as const;
export type SecurityLevelCisScanConfiguration =
  | (typeof SecurityLevelCisScanConfiguration)[keyof typeof SecurityLevelCisScanConfiguration]
  | (string & {});

export const securityLevelCisScanConfigurationSchema: EnumSchema<SecurityLevelCisScanConfiguration> =
  s.enumOf<SecurityLevelCisScanConfiguration>(SecurityLevelCisScanConfiguration);
