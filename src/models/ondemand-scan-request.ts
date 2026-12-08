import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OndemandScanRequest = {
  /** The ID of the resource to scan on demand. */
  resourceId: string;
  /** The type of the resource to scan on demand. @default "AMI" */
  resourceType?: "AMI";
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ondemandScanRequestSchema: Schema<OndemandScanRequest> = s.object<OndemandScanRequest>(
  {
    resourceId: s.string(),
    resourceType: s.defaulted(s.literal("AMI"), "AMI"),
    clientToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
