import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reportFormatSchema, type ReportFormat } from "./report-format.js";

export type CisScanReportGetRequest = {
  /** The scan ARN. */
  scanArn: string;
  /** The target accounts. */
  targetAccounts?: string[];
  /**
   * The format of the report. Valid values are PDF and CSV. If no value is specified, the report
   * format defaults to PDF.
   */
  reportFormat?: ReportFormat;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisScanReportGetRequestSchema: Schema<CisScanReportGetRequest> =
  s.object<CisScanReportGetRequest>(
    {
      scanArn: s.string(),
      targetAccounts: s.optional(s.array(s.string())),
      reportFormat: s.optional(s.lazy(() => reportFormatSchema)),
    },
    { additionalProperties: s.json() },
  );
