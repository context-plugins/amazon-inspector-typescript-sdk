import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scanStatusSchema, type ScanStatus } from "./scan-status.js";

export type CodeRepositoryOnDemandScan = {
  /** The ID of the last commit that was scanned during an on-demand scan. */
  lastScannedCommitId?: string;
  /** The timestamp when the last on-demand scan was performed. */
  lastScanAt?: Date;
  scanStatus?: ScanStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeRepositoryOnDemandScanSchema: Schema<CodeRepositoryOnDemandScan> =
  s.object<CodeRepositoryOnDemandScan>(
    {
      lastScannedCommitId: s.optional(s.string()),
      lastScanAt: s.optional(s.dateTime()),
      scanStatus: s.optional(s.lazy(() => scanStatusSchema)),
    },
    { additionalProperties: s.json() },
  );
