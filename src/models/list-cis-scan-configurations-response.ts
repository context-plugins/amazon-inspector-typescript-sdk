import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cisScanConfigurationSchema, type CisScanConfiguration } from "./cis-scan-configuration.js";

export type ListCisScanConfigurationsResponse = {
  /** The CIS scan configuration scan configurations. */
  scanConfigurations?: CisScanConfiguration[];
  /**
   * The pagination token from a previous request that's used to retrieve the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCisScanConfigurationsResponseSchema: Schema<ListCisScanConfigurationsResponse> =
  s.object<ListCisScanConfigurationsResponse>(
    {
      scanConfigurations: s.optional(s.array(s.lazy(() => cisScanConfigurationSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
