import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The locale into which you want to translate the exclusion's title, description, and
 * recommendation.
 */
export const LocaleInspector2OperationsApi = {
  EnUs: "EN_US",
} as const;
export type LocaleInspector2OperationsApi =
  | (typeof LocaleInspector2OperationsApi)[keyof typeof LocaleInspector2OperationsApi]
  | (string & {});

export const localeInspector2OperationsApiSchema: EnumSchema<LocaleInspector2OperationsApi> =
  s.enumOf<LocaleInspector2OperationsApi>(LocaleInspector2OperationsApi);
