import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The locale that you want to translate a rules package description into. */
export const LocaleDescribeRulesPackagesRequest = {
  EnUs: "EN_US",
} as const;
export type LocaleDescribeRulesPackagesRequest =
  | (typeof LocaleDescribeRulesPackagesRequest)[keyof typeof LocaleDescribeRulesPackagesRequest]
  | (string & {});

export const localeDescribeRulesPackagesRequestSchema: EnumSchema<LocaleDescribeRulesPackagesRequest> =
  s.enumOf<LocaleDescribeRulesPackagesRequest>(LocaleDescribeRulesPackagesRequest);
