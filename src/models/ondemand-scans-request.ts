import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OndemandScansRequest = {
  /** The ID of the resource whose on-demand scans are being listed. */
  resourceId: string;
  /** The type of the resource whose on-demand scans are being listed. @default "AMI" */
  resourceType?: "AMI";
  /** The maximum number of results to return in a single page of the response. */
  maxResults?: number;
  /** A pagination token from a previous response used to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ondemandScansRequestSchema: Schema<OndemandScansRequest> = s.object<OndemandScansRequest>(
  {
    resourceId: s.string(),
    resourceType: s.defaulted(s.literal("AMI"), "AMI"),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
