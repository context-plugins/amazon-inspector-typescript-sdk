import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelSbomExportResponse = {
  /** The report ID of the canceled SBOM export. */
  reportId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelSbomExportResponseSchema: Schema<CancelSbomExportResponse> =
  s.object<CancelSbomExportResponse>(
    {
      reportId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
