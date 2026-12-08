import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusInspector2OperationsApiSchema,
  type StatusInspector2OperationsApi,
} from "./status-inspector2-operations-api.js";

export type GetAssessmentReportResponse = {
  /** Specifies the status of the request to generate an assessment report. */
  status: StatusInspector2OperationsApi;
  /**
   * Specifies the URL where you can find the generated assessment report. This parameter is only
   * returned if the report is successfully generated.
   */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAssessmentReportResponseSchema: Schema<GetAssessmentReportResponse> =
  s.object<GetAssessmentReportResponse>(
    {
      status: statusInspector2OperationsApiSchema,
      url: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
