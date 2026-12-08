import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outputFormatSchema, type OutputFormat } from "./output-format.js";

export type ScanSbomRequest = {
  /**
   * The JSON file for the SBOM you want to scan. The SBOM must be in CycloneDX 1.5 format. This
   * format limits you to passing 2000 components before throwing a ValidException error.
   */
  sbom: Record<string, unknown>;
  /** The output format for the vulnerability report. */
  outputFormat?: OutputFormat;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanSbomRequestSchema: Schema<ScanSbomRequest> = s.object<ScanSbomRequest>(
  {
    sbom: s.record(s.string(), s.unknown()),
    outputFormat: s.optional(s.lazy(() => outputFormatSchema)),
  },
  { additionalProperties: s.json() },
);
