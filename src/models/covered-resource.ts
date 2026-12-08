import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceScanMetadataSchema, type ResourceScanMetadata } from "./resource-scan-metadata.js";
import { scanStatusSchema, type ScanStatus } from "./scan-status.js";

export type CoveredResource = {
  /** The type of the covered resource. */
  resourceType: string;
  /** The ID of the covered resource. */
  resourceId: string;
  /** The Amazon Web Services account ID of the covered resource. */
  accountId: string;
  /** The Amazon Inspector scan type covering the resource. */
  scanType: string;
  scanStatus?: ScanStatus;
  resourceMetadata?: ResourceScanMetadata;
  /** The date and time the resource was last checked for vulnerabilities. */
  lastScannedAt?: Date;
  /** The scan method that is applied to the instance. */
  scanMode?: string;
  /** The cloud provider of the covered resource. */
  provider?: string;
  /** The cloud provider account ID of the covered resource. */
  providerAccountId?: string;
  /** The cloud provider organization ID of the covered resource. */
  providerOrgId?: string;
  /** The cloud provider region of the covered resource. */
  providerRegion?: string;
  /** The cloud provider partition of the covered resource. */
  providerPartition?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coveredResourceSchema: Schema<CoveredResource> = s.object<CoveredResource>(
  {
    resourceType: s.string(),
    resourceId: s.string(),
    accountId: s.string(),
    scanType: s.string(),
    scanStatus: s.optional(s.lazy(() => scanStatusSchema)),
    resourceMetadata: s.optional(s.lazy(() => resourceScanMetadataSchema)),
    lastScannedAt: s.optional(s.dateTime()),
    scanMode: s.optional(s.string()),
    provider: s.optional(s.string()),
    providerAccountId: s.optional(s.string()),
    providerOrgId: s.optional(s.string()),
    providerRegion: s.optional(s.string()),
    providerPartition: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
