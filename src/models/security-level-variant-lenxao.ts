import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The security level for the CIS scan configuration. Security level refers to the Benchmark levels
 * that CIS assigns to a profile.
 */
export const SecurityLevelVariantLenxao = {
  Level1: "LEVEL_1",
  Level2: "LEVEL_2",
} as const;
export type SecurityLevelVariantLenxao =
  | (typeof SecurityLevelVariantLenxao)[keyof typeof SecurityLevelVariantLenxao]
  | (string & {});

export const securityLevelVariantLenxaoSchema: EnumSchema<SecurityLevelVariantLenxao> =
  s.enumOf<SecurityLevelVariantLenxao>(SecurityLevelVariantLenxao);
