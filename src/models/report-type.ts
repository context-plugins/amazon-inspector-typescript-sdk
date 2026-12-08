import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the type of the assessment report that you want to generate. There are two types of
 * assessment reports: a finding report and a full report. For more information, see Assessment
 * Reports.
 */
export const ReportType = {
  Finding: "FINDING",
  Full: "FULL",
} as const;
export type ReportType = (typeof ReportType)[keyof typeof ReportType] | (string & {});

export const reportTypeSchema: EnumSchema<ReportType> = s.enumOf<ReportType>(ReportType);
