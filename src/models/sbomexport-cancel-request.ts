import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SbomexportCancelRequest = {
  /** The report ID of the SBOM export to cancel. */
  reportId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sbomexportCancelRequestSchema: Schema<SbomexportCancelRequest> =
  s.object<SbomexportCancelRequest>(
    {
      reportId: s.string(),
    },
    { additionalProperties: s.json() },
  );
