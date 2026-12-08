import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RuleSetCategory = {
  Sast: "SAST",
  Iac: "IAC",
  Sca: "SCA",
} as const;
export type RuleSetCategory = (typeof RuleSetCategory)[keyof typeof RuleSetCategory] | (string & {});

export const ruleSetCategorySchema: EnumSchema<RuleSetCategory> = s.enumOf<RuleSetCategory>(RuleSetCategory);
