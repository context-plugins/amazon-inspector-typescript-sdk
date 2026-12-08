import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeSecurityIntegrationSummarySchema,
  type CodeSecurityIntegrationSummary,
} from "./code-security-integration-summary.js";

export type ListCodeSecurityIntegrationsResponse = {
  /** A list of code security integration summaries. */
  integrations?: CodeSecurityIntegrationSummary[];
  /**
   * A token to use for paginating results that are returned in the response. Set the value of this
   * parameter to null for the first request. For subsequent calls, use the NextToken value returned
   * from the previous request to continue listing results after the first page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCodeSecurityIntegrationsResponseSchema: Schema<ListCodeSecurityIntegrationsResponse> =
  s.object<ListCodeSecurityIntegrationsResponse>(
    {
      integrations: s.optional(s.array(s.lazy(() => codeSecurityIntegrationSummarySchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
