import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScanSbomResponse = {
  /** The vulnerability report for the scanned SBOM. */
  sbom?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanSbomResponseSchema: Schema<ScanSbomResponse> = s.object<ScanSbomResponse>(
  {
    sbom: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
