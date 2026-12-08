import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusStartCodeSecurityScanResponseSchema,
  type StatusStartCodeSecurityScanResponse,
} from "./status-start-code-security-scan-response.js";

export type StartCodeSecurityScanResponse = {
  /** The unique identifier of the initiated scan. */
  scanId?: string;
  /** The current status of the initiated scan. */
  status?: StatusStartCodeSecurityScanResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startCodeSecurityScanResponseSchema: Schema<StartCodeSecurityScanResponse> =
  s.object<StartCodeSecurityScanResponse>(
    {
      scanId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusStartCodeSecurityScanResponseSchema)),
    },
    { additionalProperties: s.json() },
  );
