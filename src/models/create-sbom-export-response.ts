import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSbomExportResponse = {
  /** The report ID for the software bill of materials (SBOM) report. */
  reportId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSbomExportResponseSchema: Schema<CreateSbomExportResponse> =
  s.object<CreateSbomExportResponse>(
    {
      reportId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
