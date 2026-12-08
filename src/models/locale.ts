import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The locale into which you want to translate a finding description, recommendation, and the short
 * description that identifies the finding.
 */
export const Locale = {
  EnUs: "EN_US",
} as const;
export type Locale = (typeof Locale)[keyof typeof Locale] | (string & {});

export const localeSchema: EnumSchema<Locale> = s.enumOf<Locale>(Locale);
