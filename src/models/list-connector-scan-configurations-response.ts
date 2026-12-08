import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorScanConfigurationItemSchema,
  type ConnectorScanConfigurationItem,
} from "./connector-scan-configuration-item.js";

export type ListConnectorScanConfigurationsResponse = {
  /** A list of scan configuration items. */
  scanConfigurations: ConnectorScanConfigurationItem[];
  /**
   * A pagination token. If this value is not null, there are additional results available. Use this
   * token in the nextToken parameter of a subsequent request to retrieve the next page of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConnectorScanConfigurationsResponseSchema: Schema<ListConnectorScanConfigurationsResponse> =
  s.object<ListConnectorScanConfigurationsResponse>(
    {
      scanConfigurations: s.array(s.lazy(() => connectorScanConfigurationItemSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
