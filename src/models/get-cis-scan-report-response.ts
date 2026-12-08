import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusGetCisScanReportResponseSchema,
  type StatusGetCisScanReportResponse,
} from "./status-get-cis-scan-report-response.js";

export type GetCisScanReportResponse = {
  /** The URL where a PDF or CSV of the CIS scan report can be downloaded. */
  url?: string;
  /** The status. */
  status?: StatusGetCisScanReportResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCisScanReportResponseSchema: Schema<GetCisScanReportResponse> =
  s.object<GetCisScanReportResponse>(
    {
      url: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusGetCisScanReportResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
