import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The output format for the vulnerability report. */
export const OutputFormat = {
  CycloneDx15: "CYCLONE_DX_1_5",
  Inspector: "INSPECTOR",
  InspectorAlt: "INSPECTOR_ALT",
} as const;
export type OutputFormat = (typeof OutputFormat)[keyof typeof OutputFormat] | (string & {});

export const outputFormatSchema: EnumSchema<OutputFormat> = s.enumOf<OutputFormat>(OutputFormat);
