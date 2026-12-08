import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The format of the report. Valid values are PDF and CSV. If no value is specified, the report
 * format defaults to PDF.
 */
export const ReportFormat = {
  Pdf: "PDF",
  Csv: "CSV",
} as const;
export type ReportFormat = (typeof ReportFormat)[keyof typeof ReportFormat] | (string & {});

export const reportFormatSchema: EnumSchema<ReportFormat> = s.enumOf<ReportFormat>(ReportFormat);
