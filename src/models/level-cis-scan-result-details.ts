import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The CIS scan result details' level. */
export const LevelCisScanResultDetails = {
  Level1: "LEVEL_1",
  Level2: "LEVEL_2",
} as const;
export type LevelCisScanResultDetails =
  | (typeof LevelCisScanResultDetails)[keyof typeof LevelCisScanResultDetails]
  | (string & {});

export const levelCisScanResultDetailsSchema: EnumSchema<LevelCisScanResultDetails> =
  s.enumOf<LevelCisScanResultDetails>(LevelCisScanResultDetails);
