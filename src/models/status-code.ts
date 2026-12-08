import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status code indicating why the association or disassociation failed. */
export const StatusCode = {
  InternalError: "INTERNAL_ERROR",
  AccessDenied: "ACCESS_DENIED",
  ScanConfigurationNotFound: "SCAN_CONFIGURATION_NOT_FOUND",
  InvalidInput: "INVALID_INPUT",
  ResourceNotFound: "RESOURCE_NOT_FOUND",
  QuotaExceeded: "QUOTA_EXCEEDED",
} as const;
export type StatusCode = (typeof StatusCode)[keyof typeof StatusCode] | (string & {});

export const statusCodeSchema: EnumSchema<StatusCode> = s.enumOf<StatusCode>(StatusCode);
