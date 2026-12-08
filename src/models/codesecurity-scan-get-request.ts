import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSecurityResourceSchema, type CodeSecurityResource } from "./code-security-resource.js";

export type CodesecurityScanGetRequest = {
  /** Exactly one member is set. */
  resource: CodeSecurityResource;
  /** The unique identifier of the scan to retrieve. */
  scanId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codesecurityScanGetRequestSchema: Schema<CodesecurityScanGetRequest> =
  s.object<CodesecurityScanGetRequest>(
    {
      resource: codeSecurityResourceSchema,
      scanId: s.string(),
    },
    { additionalProperties: s.json() },
  );
