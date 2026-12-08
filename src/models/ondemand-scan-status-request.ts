import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OndemandScanStatusRequest = {
  /** The ID of the resource whose on-demand scan status is being requested. */
  resourceId: string;
  /** The unique identifier of the on-demand scan whose status is being requested. */
  scanId: string;
  /** The type of the resource whose on-demand scan status is being requested. @default "AMI" */
  resourceType?: "AMI";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ondemandScanStatusRequestSchema: Schema<OndemandScanStatusRequest> =
  s.object<OndemandScanStatusRequest>(
    {
      resourceId: s.string(),
      scanId: s.string(),
      resourceType: s.defaulted(s.literal("AMI"), "AMI"),
    },
    { additionalProperties: s.json() },
  );
