import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The comparison value of the CIS string filter. */
export const Comparison = {
  Equals: "EQUALS",
  Prefix: "PREFIX",
  NotEquals: "NOT_EQUALS",
} as const;
export type Comparison = (typeof Comparison)[keyof typeof Comparison] | (string & {});

export const comparisonSchema: EnumSchema<Comparison> = s.enumOf<Comparison>(Comparison);
