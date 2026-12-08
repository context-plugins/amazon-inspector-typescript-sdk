import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScanStatus = {
  /** The status code of the scan. */
  statusCode: string;
  /**
   * The scan status. Possible return values and descriptions are: ACCESS_DENIED - Resource access
   * policy restricting Amazon Inspector access. Please update the IAM policy.
   * ACCESS_DENIED_TO_ENCRYPTION_KEY - The KMS key policy doesn't allow Amazon Inspector access.
   * Update the key policy. DEEP_INSPECTION_COLLECTION_TIME_LIMIT_EXCEEDED - Amazon Inspector failed
   * to extract the package inventory because the package collection time exceeding the maximum
   * threshold of 15 minutes. DEEP_INSPECTION_DAILY_SSM_INVENTORY_LIMIT_EXCEEDED - The SSM agent
   * couldn't send inventory to Amazon Inspector because the SSM q
   */
  reason: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanStatusSchema: Schema<ScanStatus> = s.object<ScanStatus>(
  {
    statusCode: s.string(),
    reason: s.string(),
  },
  { additionalProperties: s.json() },
);
