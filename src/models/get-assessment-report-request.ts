import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportFileFormatSchema, type ReportFileFormat } from "./report-file-format.js";
import { reportTypeSchema, type ReportType } from "./report-type.js";

export type GetAssessmentReportRequest = {
  /** The ARN that specifies the assessment run for which you want to generate a report. */
  assessmentRunArn: string;
  /** Specifies the file format (html or pdf) of the assessment report that you want to generate. */
  reportFileFormat: ReportFileFormat;
  /**
   * Specifies the type of the assessment report that you want to generate. There are two types of
   * assessment reports: a finding report and a full report. For more information, see Assessment
   * Reports.
   */
  reportType: ReportType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAssessmentReportRequestSchema: Schema<GetAssessmentReportRequest> =
  s.object<GetAssessmentReportRequest>(
    {
      assessmentRunArn: s.string(),
      reportFileFormat: reportFileFormatSchema,
      reportType: reportTypeSchema,
    },
    { additionalProperties: s.json() },
  );
