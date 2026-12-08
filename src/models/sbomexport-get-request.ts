import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SbomexportGetRequest = {
  /** The report ID of the SBOM export to get details for. */
  reportId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sbomexportGetRequestSchema: Schema<SbomexportGetRequest> = s.object<SbomexportGetRequest>(
  {
    reportId: s.string(),
  },
  { additionalProperties: s.json() },
);
