import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelFindingsReportResponse = {
  /** The ID of the canceled report. */
  reportId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelFindingsReportResponseSchema: Schema<CancelFindingsReportResponse> =
  s.object<CancelFindingsReportResponse>(
    {
      reportId: s.string(),
    },
    { additionalProperties: s.json() },
  );
