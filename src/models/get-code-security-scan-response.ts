import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSecurityResourceSchema, type CodeSecurityResource } from "./code-security-resource.js";
import {
  statusGetCodeSecurityScanResponseSchema,
  type StatusGetCodeSecurityScanResponse,
} from "./status-get-code-security-scan-response.js";

export type GetCodeSecurityScanResponse = {
  /** The unique identifier of the scan. */
  scanId?: string;
  /** Exactly one member is set. */
  resource?: CodeSecurityResource;
  /** The Amazon Web Services account ID associated with the scan. */
  accountId?: string;
  /** The current status of the scan. */
  status?: StatusGetCodeSecurityScanResponse;
  /** The reason for the current status of the scan. */
  statusReason?: string;
  /** The timestamp when the scan was created. */
  createdAt?: string;
  /** The timestamp when the scan was last updated. */
  updatedAt?: string;
  /**
   * The identifier of the last commit that was scanned. This is only returned if the scan was
   * successful or skipped.
   */
  lastCommitId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCodeSecurityScanResponseSchema: Schema<GetCodeSecurityScanResponse> =
  s.object<GetCodeSecurityScanResponse>(
    {
      scanId: s.optional(s.string()),
      resource: s.optional(s.lazy(() => codeSecurityResourceSchema)),
      accountId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusGetCodeSecurityScanResponseSchema)),
      statusReason: s.optional(s.string()),
      createdAt: s.optional(s.string()),
      updatedAt: s.optional(s.string()),
      lastCommitId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
