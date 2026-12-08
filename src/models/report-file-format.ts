import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the file format (html or pdf) of the assessment report that you want to generate. */
export const ReportFileFormat = {
  Html: "HTML",
  Pdf: "PDF",
} as const;
export type ReportFileFormat = (typeof ReportFileFormat)[keyof typeof ReportFileFormat] | (string & {});

export const reportFileFormatSchema: EnumSchema<ReportFileFormat> =
  s.enumOf<ReportFileFormat>(ReportFileFormat);
