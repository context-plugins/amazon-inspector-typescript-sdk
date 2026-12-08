import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The CIS security filter value. */
export const ValueCisSecurityLevelFilter = {
  Level1: "LEVEL_1",
  Level2: "LEVEL_2",
} as const;
export type ValueCisSecurityLevelFilter =
  | (typeof ValueCisSecurityLevelFilter)[keyof typeof ValueCisSecurityLevelFilter]
  | (string & {});

export const valueCisSecurityLevelFilterSchema: EnumSchema<ValueCisSecurityLevelFilter> =
  s.enumOf<ValueCisSecurityLevelFilter>(ValueCisSecurityLevelFilter);
