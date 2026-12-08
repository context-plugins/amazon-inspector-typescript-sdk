import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReportingCancelRequest = {
  /** The ID of the report to be canceled. */
  reportId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportingCancelRequestSchema: Schema<ReportingCancelRequest> = s.object<ReportingCancelRequest>(
  {
    reportId: s.string(),
  },
  { additionalProperties: s.json() },
);
