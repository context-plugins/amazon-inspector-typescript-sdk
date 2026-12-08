import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason associated with the current on-demand scan status. */
export const ScanStatusReason = {
  AccessDenied: "ACCESS_DENIED",
  InternalError: "INTERNAL_ERROR",
  StorageLimitExceeded: "STORAGE_LIMIT_EXCEEDED",
  ExtractionCollectionTimeLimitExceeded: "EXTRACTION_COLLECTION_TIME_LIMIT_EXCEEDED",
  UnsupportedOs: "UNSUPPORTED_OS",
  ResourceTerminated: "RESOURCE_TERMINATED",
} as const;
export type ScanStatusReason = (typeof ScanStatusReason)[keyof typeof ScanStatusReason] | (string & {});

export const scanStatusReasonSchema: EnumSchema<ScanStatusReason> =
  s.enumOf<ScanStatusReason>(ScanStatusReason);
