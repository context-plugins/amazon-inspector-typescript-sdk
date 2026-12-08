import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scanStatusInspector2OndemandApiSchema,
  type ScanStatusInspector2OndemandApi,
} from "./scan-status-inspector2-ondemand-api.js";
import { scanStatusReasonSchema, type ScanStatusReason } from "./scan-status-reason.js";

export type GetOnDemandScanStatusResponse = {
  /** The unique identifier of the on-demand scan. */
  scanId: string;
  /** The ID of the resource that was scanned. */
  resourceId: string;
  /** The type of the resource that was scanned. @default "AMI" */
  resourceType?: "AMI";
  /** The current status of the on-demand scan. */
  scanStatus: ScanStatusInspector2OndemandApi;
  /** The reason associated with the current on-demand scan status. */
  scanStatusReason?: ScanStatusReason;
  /** The date and time, in ISO 8601 format, when the on-demand scan started. */
  startedAt: string;
  /**
   * The date and time, in ISO 8601 format, when the on-demand scan completed. This field is absent
   * if the scan has not completed.
   */
  completedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOnDemandScanStatusResponseSchema: Schema<GetOnDemandScanStatusResponse> =
  s.object<GetOnDemandScanStatusResponse>(
    {
      scanId: s.string(),
      resourceId: s.string(),
      resourceType: s.defaulted(s.literal("AMI"), "AMI"),
      scanStatus: scanStatusInspector2OndemandApiSchema,
      scanStatusReason: s.optional(s.lazy(() => scanStatusReasonSchema)),
      startedAt: s.string(),
      completedAt: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
