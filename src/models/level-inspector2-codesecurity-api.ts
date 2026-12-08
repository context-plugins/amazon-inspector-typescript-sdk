import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The security level for the scan configuration. */
export const LevelInspector2CodesecurityApi = {
  Organization: "ORGANIZATION",
  Account: "ACCOUNT",
} as const;
export type LevelInspector2CodesecurityApi =
  | (typeof LevelInspector2CodesecurityApi)[keyof typeof LevelInspector2CodesecurityApi]
  | (string & {});

export const levelInspector2CodesecurityApiSchema: EnumSchema<LevelInspector2CodesecurityApi> =
  s.enumOf<LevelInspector2CodesecurityApi>(LevelInspector2CodesecurityApi);
