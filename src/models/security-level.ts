import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The security level for the CIS scan. Security level refers to the Benchmark levels that CIS
 * assigns to a profile.
 */
export const SecurityLevel = {
  Level1: "LEVEL_1",
  Level2: "LEVEL_2",
} as const;
export type SecurityLevel = (typeof SecurityLevel)[keyof typeof SecurityLevel] | (string & {});

export const securityLevelSchema: EnumSchema<SecurityLevel> = s.enumOf<SecurityLevel>(SecurityLevel);
