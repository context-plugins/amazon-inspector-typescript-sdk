import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeSecurityScanConfigurationSummarySchema,
  type CodeSecurityScanConfigurationSummary,
} from "./code-security-scan-configuration-summary.js";

export type ListCodeSecurityScanConfigurationsResponse = {
  /** A list of code security scan configuration summaries. */
  configurations?: CodeSecurityScanConfigurationSummary[];
  /**
   * A token to use for paginating results that are returned in the response. Set the value of this
   * parameter to null for the first request. For subsequent calls, use the NextToken value returned
   * from the previous request to continue listing results after the first page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCodeSecurityScanConfigurationsResponseSchema: Schema<ListCodeSecurityScanConfigurationsResponse> =
  s.object<ListCodeSecurityScanConfigurationsResponse>(
    {
      configurations: s.optional(s.array(s.lazy(() => codeSecurityScanConfigurationSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
