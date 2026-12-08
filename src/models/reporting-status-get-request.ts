import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReportingStatusGetRequest = {
  /** The ID of the report to retrieve the status of. */
  reportId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportingStatusGetRequestSchema: Schema<ReportingStatusGetRequest> =
  s.object<ReportingStatusGetRequest>(
    {
      reportId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
